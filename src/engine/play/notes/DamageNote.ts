import {
    Archetype,
    Judgment,
    Rect,
    SkinSpriteName,
    defineImport,
    defineSkin,
    levelMemory,
    skin,
    time,
    touches,
} from 'sonolus.js'

// Mengambil tekstur sprite dari skin
const damageSkin = defineSkin({
    sprites: {
        damageNote: SkinSpriteName.NoteHeadRed,
    },
})

// Memori bersama untuk memicu kilatan layar merah saat terkena damage
export const damageMemory = levelMemory({
    flashAlpha: Number,
})

export class DamageNote extends Archetype {
    import = this.defineImport({
        beat: { name: '#BEAT', type: Number },
        lane: { name: '#LANE', type: Number },
        speed: { name: '#SPEED', type: Number },
    })

    targetTime = this.entityMemory(Number)

    globalPreprocess() {
        // Kena sentuh (Perfect/Great/Good) = -200 HP | Dihindari (Miss) = 0 HP
        this.archetypeLife.set({
            perfect: -200,
            great: -200,
            good: -200,
            miss: 0,
        })
    }

    preprocess() {
        this.targetTime = this.import.beat
    }

    spawnOrder() {
        return this.targetTime - 2
    }

    shouldSpawn() {
        return time.now >= this.targetTime - 2
    }

    updateSequential() {
        // Jika berhasil dihindari sampai melewati batas waktu, dianggap aman (Miss = 0 penalty)
        if (time.now > this.targetTime + 0.06) {
            this.result.judgment = Judgment.Miss
            this.despawn = true
        }
    }

    touch() {
        // Cek apakah note berada di jendela waktu kena garis (±50ms)
        if (Math.abs(time.now - this.targetTime) > 0.05) return

        for (const touch of touches) {
            // Deteksi jari yang menyentuh atau menempel di sekitar posisi X note
            if (Math.abs(touch.position.x - this.import.lane) <= 0.35) {
                this.result.judgment = Judgment.Perfect
                this.result.accuracy = 0
                damageMemory.flashAlpha = 0.55 // Memicu kilatan merah di layar
                this.despawn = true
                break
            }
        }
    }

    updateParallel() {
        if (this.despawn) return

        // Hitung posisi jatuh note menuju garis judgment (y = -0.6)
        const speed = this.import.speed || 1
        const y = -0.6 + (this.targetTime - time.now) * speed * 1.5

        const layout = new Rect({
            l: this.import.lane - 0.25,
            r: this.import.lane + 0.25,
            b: y - 0.04,
            t: y + 0.04,
        })

        damageSkin.sprites.damageNote.draw(layout, 10, 1)
    }
}
