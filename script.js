/**
 * Statistics & Probability — Quick Revision Notes
 * script.js  (updated)
 *
 * Responsibilities:
 *  1. Define topic data (sections + cards)
 *  2. Render section headers and card grids into #sections-container
 *  3. Drive the lightbox (open / close / keyboard / focus-trap)
 *  4. Wire download buttons
 *  5. Render search bar
 *  6. Render calculator section stub (full logic in calculator.js)
 *  7. Misc: year in footer, topic count in hero
 */

'use strict';

/* =========================================================================
   DATA — edit this array to add / remove / reorganise topics
   Image paths are relative to index.html (i.e. images/<filename>)
   ========================================================================= */

const SECTIONS = [
  {
    id: 'foundations',
    label: 'Chapter 01',
    title: 'Statistical Foundations & Data Nature',
    description: 'Core vocabulary and data classification — the scaffolding every statistical method builds on.',
    cards: [
      {
        index: '00',
        title: 'Types of Statistics',
        file: '00_type_of_a_stats.jpeg',
        alt: 'Overview diagram showing descriptive vs inferential statistics',
        keywords: ['descriptive', 'inferential', 'statistics', 'types']
      },
      {
        index: '01',
        title: 'Types of Data',
        file: '01_type_of_data_in_stats.jpeg',
        alt: 'Hierarchy of data types: nominal, ordinal, interval, ratio',
        keywords: ['nominal', 'ordinal', 'interval', 'ratio', 'data types', 'categorical', 'quantitative']
      },
      {
        index: '08',
        title: 'Measurement Scales',
        file: '08_understanding_measuringscale.jpeg',
        alt: 'Visual comparison of the four measurement scales',
        keywords: ['measurement', 'scales', 'nominal', 'ordinal', 'interval', 'ratio']
      }
    ]
  },
  {
    id: 'descriptive',
    label: 'Chapter 02',
    title: 'Descriptive Statistics',
    description: 'Summarising data with central tendency, dispersion, and visualization.',
    cards: [
      {
        index: '43',
        title: 'Measures of Central Tendency',
        file: '43_measure_of_centeral_tendency.jpeg',
        alt: 'Overview of mean, median, and mode as measures of central tendency',
        keywords: ['central tendency', 'mean', 'median', 'mode', 'summary statistic'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '47',
        title: 'Arithmetic Mean',
        file: '47_ArithmeticMean.jpeg',
        alt: 'Definition, formula, and properties of the arithmetic mean',
        keywords: ['arithmetic mean', 'average', 'central tendency'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '46',
        title: 'Geometric Mean',
        file: '46_GeometricMean.jpeg',
        alt: 'Definition, formula, and use cases for the geometric mean',
        keywords: ['geometric mean', 'central tendency', 'growth rate'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '45',
        title: 'Harmonic Mean',
        file: '45_HarmonicMean.jpeg',
        alt: 'Definition, formula, and use cases for the harmonic mean',
        keywords: ['harmonic mean', 'central tendency', 'rates'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '44',
        title: 'Relationship Between AM, GM & HM',
        file: '44_relationship_bw_AM_GM_HM.jpeg',
        alt: 'Inequality and relationship between arithmetic, geometric, and harmonic means',
        keywords: ['arithmetic mean', 'geometric mean', 'harmonic mean', 'am gm hm inequality'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '40',
        title: 'Mode',
        file: '40_mode.jpeg',
        alt: 'Definition and identification of the mode in a data set',
        keywords: ['mode', 'central tendency', 'most frequent value'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '39',
        title: 'Relationship Between Mean, Median & Mode',
        file: '39_relationship_mean_median_mode.jpeg',
        alt: 'Empirical relationship between mean, median, and mode, including Karl Pearson\'s formula',
        keywords: ['mean', 'median', 'mode', 'skewness', 'relationship'],
        group: 'Central Tendency',
        isNew: true
      },
      {
        index: '42',
        title: 'Measures of Dispersion',
        file: '42_measure_of_dispresion.jpeg',
        alt: 'Overview of range, variance, standard deviation, and other dispersion measures',
        keywords: ['dispersion', 'variance', 'standard deviation', 'range', 'spread'],
        group: 'Dispersion',
        isNew: true
      },
      {
        index: '41',
        title: 'Types of Graphs',
        file: '41_types_of_graphs.jpeg',
        alt: 'Overview of common statistical graph types and when to use each',
        keywords: ['graphs', 'charts', 'histogram', 'bar chart', 'visualization'],
        group: 'Visualization',
        isNew: true
      },
      {
        index: '16',
        title: 'Box Plot',
        file: '16_boxplot.jpeg',
        alt: 'Anatomy of a box-and-whisker plot with IQR labelled',
        keywords: ['box plot', 'whisker', 'iqr', 'quartile', 'median', 'outlier'],
        group: 'Visualization'
      },
      {
        index: '25',
        title: 'Scatter Plot',
        file: '25_scatter_plot.jpeg',
        alt: 'Scatter plot construction and interpretation for bivariate data',
        keywords: ['scatter plot', 'correlation', 'bivariate', 'visualization'],
        group: 'Visualization',
        isNew: true
      }
    ]
  },
  {
    id: 'probability',
    label: 'Chapter 03',
    title: 'Probability Foundations',
    description: 'Conditional probability, Bayesian reasoning, and the Central Limit Theorem — the bridge from data to inference.',
    cards: [
      {
        index: '22',
        title: 'Conditional Probability',
        file: '22_conditional_probability.jpeg',
        alt: 'Conditional probability formula, notation, and Venn diagram illustration',
        keywords: ['conditional', 'probability', 'p(a|b)', 'joint', 'event', 'dependent'],
        isNew: true
      },
      {
        index: '15',
        title: 'Bayes\' Theorem',
        file: '15_Bayes_theorem.jpeg',
        alt: 'Formula and visual walkthrough of Bayes\' Theorem',
        keywords: ['bayes', 'bayesian', 'posterior', 'prior', 'likelihood', 'conditional']
      },
      {
        index: '09',
        title: 'Central Limit Theorem (CLT)',
        file: '09_CLT.jpeg',
        alt: 'Diagram illustrating how sample means converge to a normal distribution',
        keywords: ['central limit theorem', 'clt', 'normal distribution', 'sampling', 'mean']
      }
    ]
  },
  {
    id: 'estimation',
    label: 'Chapter 04',
    title: 'Estimation',
    description: 'Using sample data to estimate population parameters within a margin of error.',
    cards: [
      {
        index: '48',
        title: 'Confidence Interval',
        file: '48_Confidence_interval.jpeg',
        alt: 'Definition, formula, and interpretation of a confidence interval',
        keywords: ['confidence interval', 'estimation', 'margin of error', 'interval estimate'],
        isNew: true
      }
    ]
  },
  {
    id: 'hypothesis',
    label: 'Chapter 05',
    title: 'Hypothesis Testing Framework',
    description: 'Six-step workflow, hypothesis formulation, decision thresholds, and interpreting results.',
    cards: [
      {
        index: '07',
        title: 'Hypothesis Testing — 6-Step Workflow',
        file: '07_hypothesis_testing_workflow_6steps.jpeg',
        alt: 'Flowchart of the standard six-step hypothesis testing procedure',
        keywords: ['hypothesis', 'workflow', 'steps', 'null', 'alternative', 'reject'],
        group: 'Workflow'
      },
      {
        index: '35',
        title: 'Hypothesis Testing Basics',
        file: '35_hypothesis_testing_basics.jpeg',
        alt: 'Foundational overview of hypothesis testing concepts and terminology',
        keywords: ['hypothesis testing', 'basics', 'null hypothesis', 'alternative hypothesis'],
        group: 'Workflow',
        isNew: true
      },
      {
        index: '32',
        title: 'Types of Hypotheses',
        file: '32_types_of_hypotheses.jpeg',
        alt: 'Overview of null, alternative, directional, and non-directional hypotheses',
        keywords: ['hypotheses', 'null hypothesis', 'alternative hypothesis', 'directional'],
        group: 'Defining Hypotheses',
        isNew: true
      },
      {
        index: '33',
        title: 'Simple vs Composite Hypothesis',
        file: '33_simple_vs_composite_hypothesis.jpeg',
        alt: 'Comparison of simple and composite hypotheses with examples',
        keywords: ['simple hypothesis', 'composite hypothesis', 'hypothesis types'],
        group: 'Defining Hypotheses',
        isNew: true
      },
      {
        index: '26',
        title: 'Formulating the Right Hypothesis',
        file: '26_right_hypothesis.jpeg',
        alt: 'Guide to correctly formulating a testable hypothesis',
        keywords: ['hypothesis formulation', 'null hypothesis', 'alternative hypothesis'],
        group: 'Defining Hypotheses',
        isNew: true
      },
      {
        index: '28',
        title: 'Significance of Alpha',
        file: '28_signfcance_of_alhpa.jpeg',
        alt: 'Explanation of the significance level (alpha) and its role in hypothesis testing',
        keywords: ['alpha', 'significance level', 'type i error', 'threshold'],
        group: 'Decision Thresholds',
        isNew: true
      },
      {
        index: '06',
        title: 'One-Tailed vs Two-Tailed Tests',
        file: '06_one-tailed_vs_two_tailed_tests.jpeg',
        alt: 'Side-by-side comparison of one-tailed and two-tailed rejection regions',
        keywords: ['one-tailed', 'two-tailed', 'rejection region', 'critical value'],
        group: 'Decision Thresholds'
      },
      {
        index: '29',
        title: 'Two-Tailed vs One-Tailed Tests',
        file: '29_twotailed_vs_one_tailed.jpeg',
        alt: 'Comparison of two-tailed and one-tailed test rejection regions',
        keywords: ['two-tailed', 'one-tailed', 'rejection region', 'critical value'],
        group: 'Decision Thresholds',
        isNew: true
      },
      {
        index: '30',
        title: 'Critical Value',
        file: '30_critical_value.jpeg',
        alt: 'Definition and calculation of the critical value in hypothesis testing',
        keywords: ['critical value', 'rejection region', 'test statistic', 'threshold'],
        group: 'Decision Thresholds',
        isNew: true
      },
      {
        index: '31',
        title: 'Test Statistic',
        file: '31_test_statistics.jpeg',
        alt: 'Definition and role of the test statistic in hypothesis testing',
        keywords: ['test statistic', 'hypothesis testing', 'z score', 't score'],
        group: 'Interpreting Results',
        isNew: true
      },
      {
        index: '19',
        title: 'The p-Value',
        file: '19_the_p_value.jpeg',
        alt: 'Explanation of p-value: definition, interpretation, and relationship to significance level',
        keywords: ['p-value', 'significance', 'alpha', 'reject', 'null hypothesis'],
        group: 'Interpreting Results',
        isNew: true
      },
      {
        index: '20',
        title: 'Type I & Type II Errors',
        file: '20_Type1andType2_error.jpeg',
        alt: 'Table and diagram distinguishing Type I (false positive) and Type II (false negative) errors',
        keywords: ['type 1', 'type 2', 'error', 'false positive', 'false negative', 'alpha', 'beta', 'power'],
        group: 'Interpreting Results',
        isNew: true
      },
      {
        index: '34',
        title: 'Type I vs Type II Error',
        file: '34_type_1error_vs_type2_error.jpeg',
        alt: 'Side-by-side comparison of Type I and Type II errors with examples',
        keywords: ['type 1 error', 'type 2 error', 'false positive', 'false negative', 'power'],
        group: 'Interpreting Results',
        isNew: true
      }
    ]
  },
  {
    id: 'test-selection',
    label: 'Chapter 06',
    title: 'Test Selection Bridge',
    description: 'Choosing between parametric and non-parametric tests based on your data\'s assumptions.',
    cards: [
      {
        index: '27',
        title: 'Parametric vs Non-Parametric Tests',
        file: '27_paramatric_vs_non_parametric.jpeg',
        alt: 'Comparison of parametric and non-parametric test assumptions and use cases',
        keywords: ['parametric', 'non-parametric', 'test selection', 'assumptions'],
        isNew: true
      }
    ]
  },
  {
    id: 'parametric',
    label: 'Chapter 07',
    title: 'Parametric Tests',
    description: 'Z-tests, t-tests, and ANOVA — the main tests for normally distributed data.',
    cards: [
      {
        index: '12',
        title: 'One-Sample Z-Test (Formula Card)',
        file: '12_oneSample_ztest.jpeg',
        alt: 'One-sample Z-test formula reference card',
        keywords: ['z-test', 'formula', 'one sample', 'z score'],
        group: 'Z-Tests'
      },
      {
        index: '05',
        title: 'One-Sample Z-Test (Two-Tailed Example)',
        file: '05_one_sample_Z_test_two_tailed_eg.jpeg',
        alt: 'Worked example of a two-tailed one-sample Z-test',
        keywords: ['z-test', 'one sample', 'two-tailed', 'worked example'],
        group: 'Z-Tests'
      },
      {
        index: '13',
        title: 'One-Sample Test — Practice Question',
        file: '13_onesample_test_question.jpeg',
        alt: 'Practice question for a one-sample hypothesis test',
        keywords: ['practice', 'question', 'one sample', 'hypothesis'],
        group: 'Z-Tests'
      },
      {
        index: '37',
        title: 'One-Sample Z-Test — Worked Example',
        file: '37_one_sample_ztest_eg.jpeg',
        alt: 'Worked numerical example of a one-sample Z-test',
        keywords: ['z-test', 'one sample', 'worked example'],
        group: 'Z-Tests',
        isNew: true
      },
      {
        index: '14',
        title: 'One-Sample Test — Right-Tailed Example',
        file: '14_one_sample_question_right_tailed.jpeg',
        alt: 'Right-tailed one-sample test worked example',
        keywords: ['right-tailed', 'one sample', 'worked example', 'critical region'],
        group: 'Z-Tests'
      },
      {
        index: '38',
        title: 'One-Sample Test — Worked Example 2',
        file: '38_one_way_solved_eg2.jpeg',
        alt: 'Second worked example solving a one-sample hypothesis test',
        keywords: ['one sample', 'worked example', 'hypothesis test'],
        group: 'Z-Tests',
        isNew: true
      },
      {
        index: '02',
        title: 'One-Sample t-Test',
        file: '02_one_sample_t-Test.jpeg',
        alt: 'Formula, assumptions, and decision rule for the one-sample t-test',
        keywords: ['t-test', 'one sample', 'mean', 'parametric'],
        group: 't-Tests'
      },
      {
        index: '03',
        title: 'Independent Samples t-Test',
        file: '03_independent_samples_t-Test.jpeg',
        alt: 'Formula and conditions for the two-sample independent t-test',
        keywords: ['t-test', 'independent', 'two sample', 'groups'],
        group: 't-Tests'
      },
      {
        index: '04',
        title: 'Paired Samples t-Test',
        file: '04_paired_test.jpeg',
        alt: 'Paired t-test formula and worked-example structure',
        keywords: ['t-test', 'paired', 'before after', 'difference'],
        group: 't-Tests'
      },
      {
        index: '49',
        title: 'Two-Sample t-Test — Worked Example',
        file: '49_TwoSample_ttest_solved_eg.jpeg',
        alt: 'Worked numerical example of an independent two-sample t-test',
        keywords: ['t-test', 'two sample', 'independent', 'worked example'],
        group: 't-Tests',
        isNew: true
      },
      {
        index: '21a',
        title: 'Analysis of Variance (ANOVA)',
        file: '21_Analysis_of_variance_anova.jpeg',
        alt: 'Comprehensive overview of Analysis of Variance concepts and formulas',
        keywords: ['anova', 'analysis of variance', 'f-test', 'sum of squares', 'degrees of freedom'],
        group: 'ANOVA',
        isNew: true
      },
      {
        index: '23',
        title: 'ANOVA Explained',
        file: '23_ANOVA_explained.jpeg',
        alt: 'Comprehensive visual explanation of ANOVA concepts, assumptions, and interpretation',
        keywords: ['anova', 'explained', 'assumptions', 'f-ratio', 'between groups', 'within groups', 'variance'],
        group: 'ANOVA',
        isNew: true
      },
      {
        index: '11',
        title: 'One-Way ANOVA',
        file: '11_one_way_anova.jpeg',
        alt: 'One-way ANOVA assumptions, F-ratio, and decision table',
        keywords: ['anova', 'one way', 'f-ratio', 'variance', 'groups'],
        group: 'ANOVA'
      },
      {
        index: '10',
        title: 'Repeated Measures ANOVA',
        file: '10_repeated_measure_anova.jpeg',
        alt: 'Repeated measures ANOVA design and within-subjects F-ratio',
        keywords: ['repeated measures', 'anova', 'within subjects', 'longitudinal'],
        group: 'ANOVA'
      },
      {
        index: '18',
        title: 'One-Way ANOVA — Worked Example',
        file: '18_one_way_anova_eg.jpeg',
        alt: 'One-way ANOVA solved numerical example with F-statistic calculation',
        keywords: ['anova', 'worked example', 'f-statistic', 'between groups', 'within groups'],
        group: 'ANOVA',
        isNew: true
      },
      {
        index: '21b',
        title: 'F-Test ANOVA — Worked Example',
        file: '21_F_test_Anova_worked_eg.jpeg',
        alt: 'Step-by-step F-test ANOVA worked numerical example',
        keywords: ['f-test', 'anova', 'worked example', 'calculation', 'f-statistic'],
        group: 'ANOVA',
        isNew: true
      },
      {
        index: '36',
        title: 'One-Way ANOVA — Worked Example 2',
        file: '36_one_way_anova_eg.jpeg',
        alt: 'Second worked example solving a one-way ANOVA problem',
        keywords: ['anova', 'one way', 'worked example', 'f-statistic'],
        group: 'ANOVA',
        isNew: true
      }
    ]
  },
  {
    id: 'nonparametric',
    label: 'Chapter 08',
    title: 'Non-Parametric / Categorical',
    description: 'Tests for categorical data and goodness of fit — no normality assumption required.',
    cards: [
      {
        index: '17',
        title: 'Chi-Square (χ²) Test',
        file: '17_chi_square_test.jpeg',
        alt: 'Chi-square test: formula, assumptions, solved independence example, decision rule, and types',
        keywords: ['chi-square', 'chi squared', 'categorical', 'goodness of fit', 'independence', 'non-parametric'],
        isNew: true
      }
    ]
  },
  {
    id: 'summary',
    label: 'Chapter 09',
    title: 'Course Summary',
    description: 'A consolidated view of the most important statistics topics for exam revision.',
    cards: [
      {
        index: '24',
        title: 'Top 10 Statistics Topics',
        file: '24_TOP_10_STATS_TOPIC.jpeg',
        alt: 'Visual summary of the top 10 most important statistics topics for exam revision',
        keywords: ['top 10', 'statistics', 'topics', 'overview', 'revision', 'summary', 'key concepts'],
        isNew: true
      }
    ]
  },
];
/* =========================================================================
   REPOSITORY LINKS
   ========================================================================= */

const REPO = {
  student: {
    name: 'Manthan Kumar',
    handle: 'manthanK1',
    repoUrl: 'https://github.com/manthanK1/stats-probability-quick-notes',
    profileUrl: 'https://github.com/manthanK1',
    role: 'Repo Maintainer'
  },
  mentor: {
    name: 'Dr. Ronald Bbosa',
    handle: 'bonaldo112',
    repoUrl: 'https://github.com/bonaldo112',
    profileUrl: 'https://github.com/bonaldo112',
    role: 'Research Mentor'
  },
  zipFile: 'Statistics_Probability_Quick_Revision_Notes.zip'
};

/* =========================================================================
   RENDER — build DOM from SECTIONS data
   ========================================================================= */

/**
 * Build the HTML for a single topic card.
 */
function buildCard(card, sectionIdx, cardIdx) {
  const imgPath = `images/${card.file}`;
  const uniqueId = `card-${sectionIdx}-${cardIdx}`;

  const article = document.createElement('article');
  article.className = 'card';
  article.setAttribute('aria-labelledby', `${uniqueId}-title`);
  if (card.isNew) article.setAttribute('data-new', 'true');

  // Store searchable text as data attributes for filtering
  const searchText = [
    card.title,
    card.file,
    card.alt,
    ...(card.keywords || [])
  ].join(' ').toLowerCase();
  article.setAttribute('data-search', searchText);

  article.innerHTML = `
    <div
      class="card-thumb-wrap"
      role="button"
      tabindex="0"
      aria-label="View full image: ${escapeHtml(card.title)}"
      data-img="${imgPath}"
      data-caption="${escapeHtml(card.title)}"
    >
      <img
        class="card-thumb"
        src="${imgPath}"
        alt="${escapeHtml(card.alt)}"
        loading="lazy"
        decoding="async"
      />
      <div class="card-thumb-overlay" aria-hidden="true">&#x1F50D;</div>
    </div>

    <div class="card-body">
      <span class="card-index" aria-hidden="true">${escapeHtml(card.index)}</span>
      <h3 class="card-title" id="${uniqueId}-title">${escapeHtml(card.title)}</h3>

      <div class="card-actions">
        <button
          class="btn btn-primary"
          type="button"
          data-img="${imgPath}"
          data-caption="${escapeHtml(card.title)}"
          aria-label="View notes: ${escapeHtml(card.title)}"
        >
          View Notes
        </button>
        <a
          class="btn btn-secondary"
          href="${imgPath}"
          download="${card.file}"
          aria-label="Download ${escapeHtml(card.title)}"
        >
          ↓ Download
        </a>
      </div>
    </div>
  `;

  return article;
}

/**
 * Build a full section element (header + card grid).
 */
function buildSection(section, idx) {
  const sectionEl = document.createElement('section');
  sectionEl.id = section.id;
  sectionEl.className = 'topic-section constrain';
  sectionEl.setAttribute('aria-labelledby', `section-${idx}-heading`);

  // Store chapter label for search filtering
  sectionEl.setAttribute('data-chapter', section.title.toLowerCase());
  sectionEl.setAttribute('data-label', section.label.toLowerCase());

  const header = document.createElement('div');
  header.className = 'section-header';
  header.innerHTML = `
    <p class="section-eyebrow">${escapeHtml(section.label)}</p>
    <h2 class="section-title" id="section-${idx}-heading">${escapeHtml(section.title)}</h2>
    <p class="section-desc">${escapeHtml(section.description)}</p>
  `;

  const grid = document.createElement('div');
  grid.className = 'card-grid';
  grid.setAttribute('role', 'list');

  section.cards.forEach((card, cardIdx) => {
    const cardEl = buildCard(card, idx, cardIdx);
    cardEl.setAttribute('role', 'listitem');
    grid.appendChild(cardEl);
  });

  // Empty state (shown when search filters out all cards in this section)
  const empty = document.createElement('p');
  empty.className = 'section-empty-msg';
  empty.textContent = 'No matching notes in this chapter.';
  empty.setAttribute('aria-live', 'polite');

  sectionEl.appendChild(header);
  sectionEl.appendChild(grid);
  sectionEl.appendChild(empty);

  return sectionEl;
}

/**
 * Inject all sections into #sections-container.
 */
function renderSections() {
  const container = document.getElementById('sections-container');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  SECTIONS.forEach((section, idx) => {
    fragment.appendChild(buildSection(section, idx));
  });

  container.appendChild(fragment);
}

/* =========================================================================
   SEARCH
   ========================================================================= */

function renderSearchBar() {
  const container = document.getElementById('sections-container');
  if (!container) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'search-wrapper constrain';
  wrapper.setAttribute('role', 'search');
  wrapper.innerHTML = `
    <div class="search-inner">
      <label for="notes-search" class="search-label">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <span class="sr-only">Search notes</span>
      </label>
      <input
        id="notes-search"
        class="search-input"
        type="search"
        placeholder="Search by topic, chapter, or keyword…"
        autocomplete="off"
        spellcheck="false"
        aria-label="Search revision notes"
      />
      <span class="search-count" id="search-count" aria-live="polite" aria-atomic="true"></span>
      <button class="search-clear" id="search-clear" type="button" aria-label="Clear search" hidden>
        &#x2715;
      </button>
    </div>
  `;

  // Keep the search bar at the top of the page, directly below the header.
  const header = document.querySelector('.site-header');
  if (header && header.parentNode) {
    header.insertAdjacentElement('afterend', wrapper);
  } else {
    container.parentNode.insertBefore(wrapper, container);
  }

  // Wire events
  const input = document.getElementById('notes-search');
  const clearBtn = document.getElementById('search-clear');
  const countEl = document.getElementById('search-count');

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearBtn.hidden = q.length === 0;
    filterCards(q, countEl);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.hidden = true;
    filterCards('', countEl);
    input.focus();
  });
}

/**
 * Filter cards and sections based on query string.
 * Matches against: card title, keywords, filename, chapter label.
 */
function filterCards(query, countEl) {
  const q = query.toLowerCase().trim();
  const container = document.getElementById('sections-container');
  if (!container) return;

  const sections = container.querySelectorAll('.topic-section');
  let totalVisible = 0;

  sections.forEach(section => {
    const chapterText = (section.getAttribute('data-chapter') || '') + ' ' + (section.getAttribute('data-label') || '');
    const chapterMatch = q && chapterText.includes(q);
    const cards = section.querySelectorAll('.card');
    let visibleInSection = 0;

    cards.forEach(card => {
      const searchText = card.getAttribute('data-search') || '';
      const visible = !q || chapterMatch || searchText.includes(q);
      card.style.display = visible ? '' : 'none';
      if (visible) visibleInSection++;
    });

    totalVisible += visibleInSection;

    const emptyMsg = section.querySelector('.section-empty-msg');
    const grid = section.querySelector('.card-grid');

    if (q) {
      section.style.display = visibleInSection === 0 && !chapterMatch ? 'none' : '';
      if (emptyMsg) emptyMsg.hidden = visibleInSection > 0 || chapterMatch;
      if (chapterMatch) {
        // Show all cards if chapter matches
        cards.forEach(c => { c.style.display = ''; });
        visibleInSection = cards.length;
        totalVisible += visibleInSection;
        if (emptyMsg) emptyMsg.hidden = true;
      }
    } else {
      section.style.display = '';
      cards.forEach(c => { c.style.display = ''; });
      if (emptyMsg) emptyMsg.hidden = true;
    }
  });

  if (countEl) {
    if (q) {
      const total = container.querySelectorAll('.card').length;
      countEl.textContent = `${totalVisible} of ${total} notes`;
    } else {
      countEl.textContent = '';
    }
  }
}

/* =========================================================================
   HERO — topic count
   ========================================================================= */

function setTopicCount() {
  const countEl = document.getElementById('topic-count');
  if (!countEl) return;
  const total = SECTIONS.reduce((sum, s) => sum + s.cards.length, 0);
  countEl.textContent = `${total} topics`;
}

/* =========================================================================
   LIGHTBOX
   ========================================================================= */

const Lightbox = (() => {
  let _overlay, _img, _caption, _closeBtn, _backdrop;
  let _lastFocused = null;

  function init() {
    _overlay  = document.getElementById('lightbox');
    _img      = document.getElementById('lightbox-img');
    _caption  = document.getElementById('lightbox-caption');
    _closeBtn = document.getElementById('lightbox-close');
    _backdrop = document.getElementById('lightbox-backdrop');

    if (!_overlay) return;

    _backdrop.addEventListener('click', close);
    _closeBtn.addEventListener('click', close);
    _overlay.addEventListener('keydown', onKeydown);
  }

  function open(imgSrc, captionText) {
    _lastFocused = document.activeElement;
    _img.src     = imgSrc;
    _img.alt     = captionText;
    _caption.textContent = captionText;
    _overlay.setAttribute('aria-hidden', 'false');
    _overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    _closeBtn.focus();
  }

  function close() {
    _overlay.setAttribute('aria-hidden', 'true');
    _overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { _img.src = ''; _img.alt = ''; }, 200);
    if (_lastFocused) _lastFocused.focus();
  }

  function onKeydown(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const focusable = _overlay.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  }

  return { init, open, close };
})();

/* =========================================================================
   EVENT DELEGATION — card clicks + keyboard
   ========================================================================= */

function wireCardEvents() {
  const container = document.getElementById('sections-container');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-img]');
    if (!btn) return;
    if (btn.tagName === 'A' && btn.hasAttribute('download')) return;
    Lightbox.open(btn.getAttribute('data-img'), btn.getAttribute('data-caption'));
  });

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const thumb = e.target.closest('.card-thumb-wrap[role="button"]');
      if (!thumb) return;
      e.preventDefault();
      Lightbox.open(thumb.getAttribute('data-img'), thumb.getAttribute('data-caption'));
    }
  });
}

/* =========================================================================
   FOOTER YEAR
   ========================================================================= */

function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* =========================================================================
   UTILITY
   ========================================================================= */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* =========================================================================
   RESOURCES BANNER
   ========================================================================= */

function renderResourcesBanner() {
  const container = document.getElementById('sections-container');
  if (!container) return;

  const GH_ICON = `<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`;

  const section = document.createElement('section');
  section.className = 'resources-banner constrain';
  section.setAttribute('aria-labelledby', 'resources-heading');

  section.innerHTML = `
    <div class="resources-inner">
      <div class="resources-text">
        <p class="section-eyebrow">Open Source</p>
        <h2 class="section-title" id="resources-heading">Resources &amp; Links</h2>
        <p class="section-desc">
          Source repository, mentor profile, and a single-file download of all revision images.
        </p>
      </div>

      <div class="resources-cards">
        <a
          class="repo-card"
          href="${REPO.student.repoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open ${escapeHtml(REPO.student.name)}'s repository on GitHub"
        >
          <div class="repo-card-icon">${GH_ICON}</div>
          <div class="repo-card-body">
            <span class="repo-card-role">${escapeHtml(REPO.student.role)}</span>
            <span class="repo-card-name">${escapeHtml(REPO.student.name)}</span>
            <span class="repo-card-handle">@${escapeHtml(REPO.student.handle)}</span>
            <span class="repo-card-url">stats-probability-quick-notes ↗</span>
          </div>
        </a>

        <a
          class="repo-card"
          href="${REPO.mentor.profileUrl}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open ${escapeHtml(REPO.mentor.name)}'s GitHub profile"
        >
          <div class="repo-card-icon">${GH_ICON}</div>
          <div class="repo-card-body">
            <span class="repo-card-role">${escapeHtml(REPO.mentor.role)}</span>
            <span class="repo-card-name">${escapeHtml(REPO.mentor.name)}</span>
            <span class="repo-card-handle">@${escapeHtml(REPO.mentor.handle)}</span>
            <span class="repo-card-url">View Profile ↗</span>
          </div>
        </a>

        <a
          class="repo-card repo-card--download"
          href="${escapeHtml(REPO.zipFile)}"
          download
          aria-label="Download all revision notes as a ZIP archive"
        >
          <div class="repo-card-icon" aria-hidden="true">⬇</div>
          <div class="repo-card-body">
            <span class="repo-card-role">Offline Study</span>
            <span class="repo-card-name">Download All Notes</span>
            <span class="repo-card-handle">JPEG images</span>
            <span class="repo-card-url">${escapeHtml(REPO.zipFile)}</span>
          </div>
        </a>

        <button
          class="repo-card repo-card--pdf"
          id="download-pdf-btn"
          type="button"
          aria-label="Generate and download a complete PDF of all revision notes"
        >
          <div class="repo-card-icon" aria-hidden="true">📄</div>
          <div class="repo-card-body">
            <span class="repo-card-role">Complete Reference</span>
            <span class="repo-card-name">Download PDF</span>
            <span class="repo-card-handle">All chapters · Cover · TOC</span>
            <span class="repo-card-url" id="pdf-btn-status">Generate PDF ↓</span>
          </div>
        </button>
      </div>
    </div>
  `;

  container.appendChild(section);

  // Wire PDF button — delegate to pdf-generator module
  const pdfBtn = document.getElementById('download-pdf-btn');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      if (typeof generatePDF === 'function') {
        generatePDF(SECTIONS, document.getElementById('pdf-btn-status'));
      } else {
        alert('PDF generator is loading — please try again in a moment.');
      }
    });
  }
}

/* =========================================================================
   BOOT
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  renderSections();         // inject section + card DOM
  renderSearchBar();        // live search above notes
  renderResourcesBanner();  // GitHub links + Download All + PDF
  setTopicCount();          // update hero meta badge
  Lightbox.init();          // set up lightbox listeners
  wireCardEvents();         // delegate clicks on cards
  setYear();                // footer copyright year

  // Calculator section is rendered by calculator.js (loaded after this script)
});