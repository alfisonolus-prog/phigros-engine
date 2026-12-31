import { defineEngine } from 'sonolus.js'
import { play } from './engine/play'

export default defineEngine({
    configuration: {
        options: [],
    },
    data: play,
})
