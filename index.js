/**
 * Host half of the Inline full process bundle.
 *
 * Two responsibilities:
 *  1. Inventory row: the bundle needs an activatable Host entry so the Plugin
 *     Manager can list it and the Web client half can load.
 *  2. Reasoning language: the inline block shows the model's reasoning verbatim,
 *     so this row asks the model to write that reasoning in Simplified Chinese.
 *     It registers one prompt section and never touches session state.
 */
export const inject = ['systemPrompt'];

export function apply(ctx) {
  ctx.systemPrompt.section({
    name: 'full-detail/reasoning-language',
    order: 900,
    text: '思考过程（thinking / reasoning 内容）请使用简体中文书写；最终回答使用和用户相同的语言。',
  });
}
