export const analyticsEvents = {
  articleHeartTapped: 'article_heart_tapped',
  articleHeartFilled: 'article_heart_filled',
  vocabularyHeartTapped: 'vocabulary_heart_tapped',
  vocabularyHeartFilled: 'vocabulary_heart_filled',
  contentCopied: 'content_copied',
  termOpened: 'term_opened',
  sceneExamplePlayed: 'scene_example_played',
  sectionNavClicked: 'section_nav_clicked',
  uiStyleSwitched: 'ui_style_switched',
} as const;

export const styleSwitchMethods = {
  drag: 'drag',
  click: 'click',
  keyboard: 'keyboard',
} as const;

export const copySources = {
  articleCode: 'article_code',
  articlePrompt: 'article_prompt',
  lintRulesSetup: 'lint_rules_setup',
  termName: 'term_name',
  termCss: 'term_css',
  promptKeyword: 'prompt_keyword',
} as const;

export const termOpenTriggers = {
  media: 'media',
  breakdownLink: 'breakdown_link',
  examplesLink: 'examples_link',
} as const;
