/* eslint-disable @typescript-eslint/no-require-imports */
const { execSync } = require('child_process');
const inquirer = require('inquirer');
const readline = require('readline');
const fs = require('fs');
const crypto = require('crypto');

(async () => {
  try {
    const MAX_SUBJECT_LENGTH = 30; // Limit for the commit subject

    const typeExplanations = {
      feat: 'A new feature',
      fix: 'A bug fix',
      docs: 'Documentation changes',
      style: 'Code style updates (formatting, no logic changes)',
      ref: 'Code refactoring (no new features or bug fixes)',
      test: 'Adding or updating tests',
      chore: 'Routine tasks or maintenance',
      conf: 'Primary configuration for something',
      perf: 'Doing some performance Improvements',
      refactor: 'Doing some code quality improvements',
    };

    const predefinedScopes = [
      'global',
      'gallery'
    ];

    const headStatus = execSync(
      'git symbolic-ref --short -q HEAD || echo "detached"',
    )
      .toString()
      .trim();
    if (headStatus === 'detached') {
      const { proceed } = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'proceed',
          message: 'HEAD is detached. Do you want to continue?',
          default: false,
        },
      ]);

      if (!proceed) {
        console.log('Aborting commit.');
        process.exit(1);
      }
    }

    const branch = execSync('git branch --show-current').toString().trim();
    const { confirmBranch } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirmBranch',
        message: `Do you want to commit to the current branch: ${branch}?`,
        default: true,
      },
    ]);

    if (!confirmBranch) {
      console.log('Aborting commit.');
      process.exit(1);
    }

    let commitDetails = {};
    const questions = [
      {
        type: 'list',
        name: 'type',
        message: 'Select the type of change:',
        choices: Object.keys(typeExplanations).map((key) => ({
          name: `${key} - ${typeExplanations[key]}`,
          value: key,
        })),
      },
      {
        type: 'list',
        name: 'scope',
        message: 'Specify the scope of this change:',
        choices: predefinedScopes.map((scope) => ({
          name: scope,
          value: scope,
        })),
        validate: (input) =>
          input.length > 0 ||
          'Scope is required. Please provide a valid scope.',
      },
      {
        type: 'input',
        name: 'subject',
        message: `Write a short description of the change (max ${MAX_SUBJECT_LENGTH} characters):`,
        validate: (input) =>
          input.length > 0 && input.length <= MAX_SUBJECT_LENGTH
            ? true
            : `Subject must be between 1 and ${MAX_SUBJECT_LENGTH} characters.`,
        transformer: (input) =>
          `${input} (${input.length}/${MAX_SUBJECT_LENGTH})`,
      },
    ];

    let currentStep = 0;
    const previousAnswers = {};

    while (currentStep < questions.length) {
      const currentQuestion = questions[currentStep];
      const answer = await inquirer.prompt([
        { ...currentQuestion, name: `step_${currentStep}` },
      ]);

      commitDetails[currentQuestion.name] = answer[`step_${currentStep}`];
      previousAnswers[currentStep] = answer[`step_${currentStep}`];

      const navigation = await inquirer.prompt([
        {
          type: 'list',
          name: 'navigation',
          message: 'What would you like to do?',
          choices: [
            { name: 'Next Step', value: 'next' },
            ...(currentStep > 0
              ? [{ name: 'Previous Step', value: 'previous' }]
              : []),
            { name: 'Edit Current Step', value: 'edit' },
          ],
        },
      ]);

      if (navigation.navigation === 'previous' && currentStep > 0) {
        commitDetails[currentQuestion.name] = previousAnswers[currentStep];
        currentStep -= 1;
      } else if (navigation.navigation === 'edit') {
        continue;
      } else {
        currentStep += 1;
      }
    }

    const description = await new Promise((resolve) => {
      console.log(
        'Provide a detailed description of the change.\n' +
          '- Write each point on a new line.\n' +
          '- Press Shift + Enter for a new line.\n' +
          '- Press Enter alone to finish.',
      );

      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });

      let lines = [];
      rl.on('line', (input) => {
        if (input === '') {
          rl.close();
        } else {
          lines.push(input);
        }
      });

      rl.on('close', () => {
        resolve(lines.join('\n'));
      });
    });

    const formattedDescription = description
      .split('\n')
      .filter((line) => line.trim() !== '')
      .map((line) =>
        line.trim().endsWith(':') ? `  ${line.trim()}` : `- ${line.trim()}`,
      )
      .join('\n');

    const { type, scope, subject, issueId, youtrackCommand } = commitDetails;

    // Generate a short unique ID (first 4 chars of a hash) if no issueId provided
    const uniqueId = issueId
      ? issueId
      : crypto.randomBytes(4).toString('hex').substring(0, 4);

    const scopePart = scope ? `(${scope})` : '';
    const issuePart = ` - #${uniqueId}`; // Format: scope-uniqueId
    const commandPart = youtrackCommand ? ` ${youtrackCommand}` : '';
    const header = `${type}${scopePart}: ${subject}${issuePart}${commandPart}`;
    const body = `${formattedDescription}`;

    const commitMessageFile = './.git_commit_msg.txt';
    fs.writeFileSync(commitMessageFile, `${header}\n\n${body}`, 'utf8');

    execSync(`git commit -F ${commitMessageFile}`, { stdio: 'inherit' });

    fs.unlinkSync(commitMessageFile);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
})();