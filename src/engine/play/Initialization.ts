import {
    Archetype,
    SkinSpriteName,
    defineSkin,
    screen,
    time,
    ui,
} from 'sonolus.js'
import { damageMemory } from './notes/DamageNote'

const screenSkin = defineSkin({
    sprites: {
        flash: SkinSpriteName.NoteHeadRed,
    },
})

export class Initialization extends Archetype {
    preprocess() {
        // Tombol jeda (Pause) di pojok kiri atas
        ui.menu.set({
            anchor: screen.rect.lt.add({ x: 0.05, y: -0.05 }),
            pivot: { x: 0, y: 1 },
            size: { x: 0.12, y: 0.12 },
            rotation: 0,
            alpha: 1,
            horizontalAlign: 0,
            background: true,
        })

        // Teks Combo di tengah atas layar
        ui.combo.value.set({
            anchor: { x: 0, y: screen.rect.t - 0.06 },
            pivot: { x: 0.5, y: 1 },
            size: { x: 0, y: 0.08 },
            rotation: 0,
            alpha: 1,
            horizontalAlign: 0,
            background: false,
        })

        ui.combo.text.set({
            anchor: { x: 0, y: screen.rect.t - 0.15 },
            pivot: { x: 0.5, y: 1 },
            size: { x: 0, y: 0.03 },
            rotation: 0,
            alpha: 0.8,
            horizontalAlign: 0,
            background: false,
        })

        // Skor utama 7 digit (maksimal 1.000.000) di pojok kanan atas
        ui.metric.primary.value.set({
            anchor: screen.rect.rt.add({ x: -0.05, y: -0.05 }),
            pivot: { x: 1, y: 1 },
            size: { x: 0, y: 0.07 },
            rotation: 0,
            alpha: 1,
            horizontalAlign: 1,
            background: false,
        })

        // Catatan: ui.metric.secondary (Bar HP) sengaja tidak diaktifkan agar layar bersih

        damageMemory.flashAlpha = 0
    }

    spawnOrder() {
        return 0
    }

    shouldSpawn() {
        return true
    }

    updateParallel() {
        // Efek kilatan layar merah singkat saat terkena DamageNote
        if (damageMemory.flashAlpha > 0) {
            screenSkin.sprites.flash.draw(
                screen.rect,
                1000,
                damageMemory.flashAlpha
            )
            damageMemory.flashAlpha = Math.max(
                0,
                damageMemory.flashAlpha - time.delta * 2.2
            )
        }
    }
}
