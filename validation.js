/**
 * TOEFL ITP Grammar App - Data Validation Test Suite
 * Validates topics.json and errors.json for data integrity
 *
 * Usage:
 * - Node.js: node validation.js
 * - Browser: Include in HTML with <script> tags
 */

const fs = require('fs');
const path = require('path');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  bold: '\x1b[1m'
};

function log(type, message) {
  const timestamp = new Date().toLocaleTimeString();
  switch(type) {
    case 'success':
      console.log(`${colors.green}✓${colors.reset} [${timestamp}] ${message}`);
      break;
    case 'error':
      console.log(`${colors.red}✗${colors.reset} [${timestamp}] ${message}`);
      break;
    case 'warning':
      console.log(`${colors.yellow}⚠${colors.reset} [${timestamp}] ${message}`);
      break;
    case 'info':
      console.log(`${colors.blue}ℹ${colors.reset} [${timestamp}] ${message}`);
      break;
    case 'header':
      console.log(`\n${colors.bold}${colors.blue}${message}${colors.reset}`);
      break;
  }
}

class DataValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
    this.stats = {
      topics: 0,
      questions: 0,
      examples: 0,
      traps: 0,
      errors: 0,
      stages: {}
    };
  }

  loadJSON(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(content);
    } catch (err) {
      log('error', `Failed to load ${filePath}: ${err.message}`);
      return null;
    }
  }

  validateTopics(topics) {
    log('header', '📚 VALIDATING TOPICS.JSON');

    if (!topics || !Array.isArray(topics.topics)) {
      this.errors.push('topics.json must contain a "topics" array');
      return;
    }

    const topicsList = topics.topics;
    this.stats.topics = topicsList.length;

    log('info', `Found ${topicsList.length} topics`);

    const stageTopics = {};
    const idSet = new Set();

    topicsList.forEach((topic, idx) => {
      // Check required fields
      const required = ['id', 'title', 'priority', 'stage', 'summary', 'explanation'];
      required.forEach(field => {
        if (!topic[field]) {
          this.errors.push(`Topic[${idx}] missing required field: ${field}`);
        }
      });

      // Check ID is unique
      if (idSet.has(topic.id)) {
        this.errors.push(`Topic[${idx}] duplicate ID: ${topic.id}`);
      } else {
        idSet.add(topic.id);
      }

      // Check priority is valid
      const validPriorities = ['high', 'medium', 'foundation'];
      if (topic.priority && !validPriorities.includes(topic.priority)) {
        this.errors.push(`Topic[${idx}] invalid priority: ${topic.priority}`);
      }

      // Check stage is 1-5
      if (topic.stage && (topic.stage < 1 || topic.stage > 5)) {
        this.errors.push(`Topic[${idx}] invalid stage: ${topic.stage} (must be 1-5)`);
      }

      // Count by stage
      if (topic.stage) {
        stageTopics[topic.stage] = (stageTopics[topic.stage] || 0) + 1;
      }

      // Validate examples
      if (topic.examples && Array.isArray(topic.examples)) {
        this.stats.examples += topic.examples.length;
        topic.examples.forEach((ex, exIdx) => {
          if (!ex.wrong || !ex.right || !ex.note) {
            this.errors.push(`Topic[${idx}] Example[${exIdx}] missing wrong/right/note`);
          }
        });
      }

      // Validate traps
      if (topic.traps && Array.isArray(topic.traps)) {
        this.stats.traps += topic.traps.length;
        topic.traps.forEach((trap, trapIdx) => {
          if (!trap.name || !trap.detail) {
            this.errors.push(`Topic[${idx}] Trap[${trapIdx}] missing name/detail`);
          }
        });
      }

      // Validate questions
      if (topic.questions && Array.isArray(topic.questions)) {
        this.stats.questions += topic.questions.length;
        topic.questions.forEach((q, qIdx) => {
          // Check required question fields
          if (!q.type || !q.prompt) {
            this.errors.push(`Topic[${idx}] Question[${qIdx}] missing type/prompt`);
          }

          // Validate type
          if (q.type && !['structure', 'written-expression'].includes(q.type)) {
            this.errors.push(`Topic[${idx}] Question[${qIdx}] invalid type: ${q.type}`);
          }

          // Validate structure questions
          if (q.type === 'structure') {
            if (!Array.isArray(q.options) || q.options.length === 0) {
              this.errors.push(`Topic[${idx}] Question[${qIdx}] missing options array`);
            }
            if (q.answer === undefined || q.answer === null) {
              this.errors.push(`Topic[${idx}] Question[${qIdx}] missing answer index`);
            }
            if (q.options && q.answer !== undefined && q.answer !== -1) {
              if (q.answer < 0 || q.answer >= q.options.length) {
                this.errors.push(`Topic[${idx}] Question[${qIdx}] answer index ${q.answer} out of range (0-${q.options.length - 1})`);
              }
            }
          }

          // Validate written-expression questions
          if (q.type === 'written-expression') {
            if (!Array.isArray(q.words) || q.words.length === 0) {
              this.errors.push(`Topic[${idx}] Question[${qIdx}] missing words array`);
            }
            if (!Array.isArray(q.underlined) || q.underlined.length === 0) {
              this.errors.push(`Topic[${idx}] Question[${qIdx}] missing underlined array`);
            }
            if (q.answer !== undefined && q.answer !== -1) {
              if (q.answer < 0 || q.answer >= (q.underlined ? q.underlined.length : 0)) {
                this.errors.push(`Topic[${idx}] Question[${qIdx}] answer index ${q.answer} out of range`);
              }
            }
          }

          // Check explanation
          if (!q.explanation) {
            this.warnings.push(`Topic[${idx}] Question[${qIdx}] missing explanation`);
          }
        });
      } else {
        this.warnings.push(`Topic[${idx}] "${topic.title}" has no questions`);
      }
    });

    this.stats.stages = stageTopics;

    // Log results
    log('success', `✓ All ${topicsList.length} topics validated`);
    log('info', `   - ${this.stats.examples} total examples`);
    log('info', `   - ${this.stats.questions} total questions`);
    log('info', `   - ${this.stats.traps} total error traps`);
    log('info', `   - Stage distribution: ${JSON.stringify(stageTopics)}`);
  }

  validateErrors(errors) {
    log('header', '🚨 VALIDATING ERRORS.JSON');

    if (!errors || !Array.isArray(errors.errors)) {
      this.errors.push('errors.json must contain an "errors" array');
      return;
    }

    const errorsList = errors.errors;
    this.stats.errors = errorsList.length;

    log('info', `Found ${errorsList.length} error patterns`);

    let expectedNum = 1;
    const numSet = new Set();

    errorsList.forEach((error, idx) => {
      // Check required fields
      if (!error.num || !error.pattern || !error.example) {
        this.errors.push(`Error[${idx}] missing num/pattern/example`);
      }

      // Check numbering is sequential
      if (error.num !== expectedNum) {
        this.warnings.push(`Error[${idx}] out of sequence: expected ${expectedNum}, got ${error.num}`);
      } else {
        expectedNum++;
      }

      // Check for duplicates
      if (numSet.has(error.num)) {
        this.errors.push(`Error[${idx}] duplicate error number: ${error.num}`);
      } else {
        numSet.add(error.num);
      }

      // Check pattern and example aren't too short
      if (error.pattern && error.pattern.length < 10) {
        this.warnings.push(`Error[${idx}] pattern is very short: "${error.pattern}"`);
      }
      if (error.example && error.example.length < 5) {
        this.warnings.push(`Error[${idx}] example is very short: "${error.example}"`);
      }
    });

    log('success', `✓ All ${errorsList.length} error patterns validated`);
  }

  validateIntegrity() {
    log('header', '🔗 VALIDATING DATA INTEGRITY');

    // Check question answer values
    let invalidAnswers = 0;
    const allQuestions = [];

    // Load topics for cross-validation
    const topicsPath = path.join(__dirname, 'topics.json');
    const topics = this.loadJSON(topicsPath);

    if (topics && topics.topics) {
      topics.topics.forEach(topic => {
        if (topic.questions) {
          topic.questions.forEach(q => {
            if (q.answer !== -1 && q.answer !== undefined) {
              const isValid =
                (q.type === 'structure' && q.options && q.answer >= 0 && q.answer < q.options.length) ||
                (q.type === 'written-expression' && q.underlined && q.answer >= 0 && q.answer < q.underlined.length);

              if (!isValid) {
                invalidAnswers++;
              }
            }
          });
        }
      });
    }

    if (invalidAnswers === 0) {
      log('success', `✓ All question answers are valid`);
    } else {
      this.errors.push(`${invalidAnswers} questions have invalid answer indices`);
    }
  }

  generateReport() {
    log('header', '📊 VALIDATION REPORT');

    console.log(`\n${colors.bold}Statistics:${colors.reset}`);
    console.log(`  Topics:        ${this.stats.topics}`);
    console.log(`  Questions:     ${this.stats.questions}`);
    console.log(`  Examples:      ${this.stats.examples}`);
    console.log(`  Error Traps:   ${this.stats.traps}`);
    console.log(`  Error Patterns: ${this.stats.errors}`);

    console.log(`\n${colors.bold}Stage Distribution:${colors.reset}`);
    Object.keys(this.stats.stages)
      .sort((a, b) => a - b)
      .forEach(stage => {
        console.log(`  Stage ${stage}: ${this.stats.stages[stage]} topics`);
      });

    if (this.errors.length === 0) {
      log('success', `\n✓ All validations passed! No errors found.`);
    } else {
      log('error', `\n✗ Found ${this.errors.length} error(s):`);
      this.errors.forEach(err => console.log(`  - ${err}`));
    }

    if (this.warnings.length > 0) {
      log('warning', `\n⚠ Found ${this.warnings.length} warning(s):`);
      this.warnings.slice(0, 10).forEach(warn => console.log(`  - ${warn}`));
      if (this.warnings.length > 10) {
        console.log(`  ... and ${this.warnings.length - 10} more warnings`);
      }
    }

    console.log(`\n${colors.bold}Summary:${colors.reset}`);
    const status = this.errors.length === 0 ? `${colors.green}PASS${colors.reset}` : `${colors.red}FAIL${colors.reset}`;
    console.log(`  Status: ${status}`);
    console.log(`  Errors: ${this.errors.length}`);
    console.log(`  Warnings: ${this.warnings.length}`);
  }

  run() {
    log('header', '🧪 TOEFL APP DATA VALIDATION');

    const topicsPath = path.join(__dirname, 'topics.json');
    const errorsPath = path.join(__dirname, 'errors.json');

    // Validate topics
    const topics = this.loadJSON(topicsPath);
    if (topics) this.validateTopics(topics);

    // Validate errors
    const errors = this.loadJSON(errorsPath);
    if (errors) this.validateErrors(errors);

    // Check integrity
    this.validateIntegrity();

    // Generate report
    this.generateReport();

    // Return exit code
    return this.errors.length === 0 ? 0 : 1;
  }
}

// Run validation if executed as main module
if (require.main === module) {
  const validator = new DataValidator();
  const exitCode = validator.run();
  process.exit(exitCode);
}

module.exports = DataValidator;
