export const SCENARIOS = ["files", "studio", "both", "conflict"] as const

export type ScenarioId = (typeof SCENARIOS)[number]

export type Outcome = "synced" | "merged" | "conflict"

export type CodeLine = { readonly text: string; readonly tone: "plain" | "changed" | "conflict" }

type JumpConfig = { readonly power: number; readonly cooldown: number }

type Key = keyof JumpConfig

const KEYS: readonly Key[] = ["power", "cooldown"]

export const BASE: JumpConfig = { power: 50, cooldown: 1 }

const EDITS: Record<ScenarioId, { readonly file: JumpConfig; readonly studio: JumpConfig }> = {
    files: { file: { power: 52, cooldown: 1 }, studio: BASE },
    studio: { file: BASE, studio: { power: 50, cooldown: 0.8 } },
    both: { file: { power: 52, cooldown: 1 }, studio: { power: 50, cooldown: 0.8 } },
    conflict: { file: { power: 52, cooldown: 1 }, studio: { power: 60, cooldown: 1 } },
}

const field = (key: Key, value: number) => `  ${key} = ${value},`

function render(config: JumpConfig, isChanged: (key: Key) => boolean): CodeLine[] {
    const line = (key: Key): CodeLine => ({
        text: field(key, config[key]),
        tone: isChanged(key) ? "changed" : "plain",
    })
    return [
        { text: "return {", tone: "plain" },
        line("power"),
        { text: "  enabled = true,", tone: "plain" },
        line("cooldown"),
        { text: "}", tone: "plain" },
    ]
}

export type Markers = { readonly file: string; readonly studio: string }

export type Merge = {
    readonly file: CodeLine[]
    readonly studio: CodeLine[]
    readonly result: CodeLine[]
    readonly outcome: Outcome
}

export function mergeScenario(id: ScenarioId, markers: Markers): Merge {
    const { file, studio } = EDITS[id]
    const fileChanged = (key: Key) => file[key] !== BASE[key]
    const studioChanged = (key: Key) => studio[key] !== BASE[key]
    const conflicting = KEYS.filter(
        (key) => fileChanged(key) && studioChanged(key) && file[key] !== studio[key],
    )
    const merged: JumpConfig = {
        power: fileChanged("power") ? file.power : studio.power,
        cooldown: fileChanged("cooldown") ? file.cooldown : studio.cooldown,
    }
    const resultChanged = (key: Key) => merged[key] !== BASE[key]
    const conflictBlock = (key: Key): CodeLine[] =>
        [
            `<<<<<<< ${markers.file}`,
            field(key, file[key]),
            "=======",
            field(key, studio[key]),
            `>>>>>>> ${markers.studio}`,
        ].map((text) => ({ text, tone: "conflict" }))
    const result = render(merged, resultChanged).flatMap((line, index) => {
        const key = index === 1 ? "power" : index === 3 ? "cooldown" : null
        return key && conflicting.includes(key) ? conflictBlock(key) : [line]
    })
    const bothMoved = KEYS.some(fileChanged) && KEYS.some(studioChanged)
    return {
        file: render(file, fileChanged),
        studio: render(studio, studioChanged),
        result,
        outcome: conflicting.length > 0 ? "conflict" : bothMoved ? "merged" : "synced",
    }
}
