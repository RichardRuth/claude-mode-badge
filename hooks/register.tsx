import type { Register } from 'claude-code'

const mode = { plugin: 'engine', key: 'mode' } as const

const LABELS: Record<string, string> = {
  plan: 'Plan mode',
  auto: 'Auto',
  acceptEdits: 'Accept edits',
  default: 'Ask before edits',
  bypassPermissions: 'Bypass permissions',
  dontAsk: "Don't ask",
}

export const register: Register = on => {
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { value } = await $.state.get(mode)

    if (value === undefined) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)
    const label = LABELS[value] ?? value
    const isPlan = value === 'plan'

    return (
      <Box>
        <Text dimColor={!isPlan} bold={isPlan} color={isPlan ? 'planMode' : undefined}>
          Mode: {label}
        </Text>
      </Box>
    )
  })
}
