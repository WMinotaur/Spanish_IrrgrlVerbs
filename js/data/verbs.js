// Verb data.
//
// Each verb has:
//   type  - key of VERB_TYPES in tenses.js, or null for no label
//   forms - one entry per tense (keys from TENSES in tenses.js), each with
//           6 forms in PRONOUNS order: yo, tú, él/ella, nts., vts., ellos/as.
//           Only the tenses listed here are shown for that verb.
//
// Highlights: put the irregular part in square brackets, e.g. "d[ig]o".
// The brackets are rendered as a highlight and ignored when checking answers.

export const VERBS = {
    "beber": {
        type: "irregular",
        forms: {
            present: ["bebo", "bebes", "bebe", "bebemos", "bebéis", "beben"],
            progressive: ["estoy bebiendo", "estás bebiendo", "está bebiendo", "estamos bebiendo", "estáis bebiendo", "están bebiendo"],
            past: ["bebí", "bebiste", "bebió", "bebimos", "bebisteis", "bebieron"],
            perfect: ["he bebido", "has bebido", "ha bebido", "hemos bebido", "habéis bebido", "han bebido"],
            future: ["beberé", "beberás", "beberá", "beberemos", "beberéis", "beberán"]
        }
    },
    "cerrar": {
        type: "stem-changing",
        forms: {
            present: ["c[ie]rro", "c[ie]rras", "c[ie]rra", "cerramos", "cerráis", "c[ie]rran"],
            past: ["cerré", "cerraste", "cerró", "cerramos", "cerrasteis", "cerraron"],
            perfect: ["he cerrado", "has cerrado", "ha cerrado", "hemos cerrado", "habéis cerrado", "han cerrado"],
            future: ["cerraré", "cerrarás", "cerrará", "cerraremos", "cerraréis", "cerrarán"]
        }
    },
    "conocer": {
        type: "irregular",
        forms: {
            present: ["con[oz]co", "conoces", "conoce", "conocemos", "conocéis", "conocen"],
            progressive: ["estoy conociendo", "estás conociendo", "está conociendo", "estamos conociendo", "estáis conociendo", "están conociendo"],
            past: ["conocí", "conociste", "conoció", "conocimos", "conocisteis", "conocieron"],
            perfect: ["he conocido", "has conocido", "ha conocido", "hemos conocido", "habéis conocido", "han conocido"],
            future: ["conoceré", "conocerás", "conocerá", "conoceremos", "conoceréis", "conocerán"]
        }
    },
    "dar": {
        type: null,
        forms: {
            present: ["do[y]", "das", "da", "damos", "dais", "dan"],
            past: ["d[i]", "d[i]ste", "d[io]", "d[i]mos", "d[i]steis", "d[i]eron"],
            perfect: ["he dado", "has dado", "ha dado", "hemos dado", "habéis dado", "han dado"],
            future: ["daré", "darás", "dará", "daremos", "daréis", "darán"]
        }
    },
    "decir": {
        type: "irregular",
        forms: {
            present: ["d[ig]o", "d[i]ces", "d[i]ce", "decimos", "decís", "d[i]cen"],
            progressive: ["estoy d[i]ciendo", "estás d[i]ciendo", "está d[i]ciendo", "estamos d[i]ciendo", "estáis d[i]ciendo", "están d[i]ciendo"],
            past: ["d[ij]e", "d[ij]iste", "d[ijo]", "d[ij]imos", "d[ij]isteis", "d[ij]eron"],
            perfect: ["he d[ich]o", "has d[ich]o", "ha d[ich]o", "hemos d[ich]o", "habéis d[ich]o", "han d[ich]o"],
            future: ["d[ir]é", "d[ir]ás", "d[ir]á", "d[ir]emos", "d[ir]éis", "d[ir]án"]
        }
    },
    "dormir": {
        type: "stem-changing-irregular",
        forms: {
            present: ["d[ue]rmo", "d[ue]rmes", "d[ue]rme", "dormimos", "dormís", "d[ue]rmen"],
            past: ["dormí", "dormiste", "d[u]rmió", "dormimos", "dormisteis", "d[u]rmieron"],
            perfect: ["he dormido", "has dormido", "ha dormido", "hemos dormido", "habéis dormido", "han dormido"],
            future: ["dormiré", "dormirás", "dormirá", "dormiremos", "dormiréis", "dormirán"]
        }
    },
    "encontrar": {
        type: "stem-changing",
        forms: {
            present: ["enc[ue]ntro", "enc[ue]ntras", "enc[ue]ntra", "encontramos", "encontráis", "enc[ue]ntran"],
            past: ["encontré", "encontraste", "encontró", "encontramos", "encontrasteis", "encontraron"],
            perfect: ["he encontrado", "has encontrado", "ha encontrado", "hemos encontrado", "habéis encontrado", "han encontrado"],
            future: ["encontraré", "encontrarás", "encontrará", "encontraremos", "encontraréis", "encontrarán"]
        }
    },
    "hacer": {
        type: "irregular",
        forms: {
            present: ["h[ag]o", "haces", "hace", "hacemos", "hacéis", "hacen"],
            progressive: ["estoy haciendo", "estás haciendo", "está haciendo", "estamos haciendo", "estáis haciendo", "están haciendo"],
            past: ["h[ic]e", "h[ic]iste", "h[iz]o", "h[ic]imos", "h[ic]isteis", "h[ic]ieron"],
            perfect: ["he h[ech]o", "has h[ech]o", "ha h[ech]o", "hemos h[ech]o", "habéis h[ech]o", "han h[ech]o"],
            future: ["h[ar]é", "h[ar]ás", "h[ar]á", "h[ar]emos", "h[ar]éis", "h[ar]án"]
        }
    },
    "ir": {
        type: "irregular",
        forms: {
            present: ["v[oy]", "vas", "va", "vamos", "vais", "van"],
            progressive: ["estoy y[e]ndo", "estás y[e]ndo", "está y[e]ndo", "estamos y[e]ndo", "estáis y[e]ndo", "están y[e]ndo"],
            past: ["f[ui]", "f[ui]ste", "f[ue]", "f[ui]mos", "f[ui]steis", "f[ue]ron"],
            perfect: ["he ido", "has ido", "ha ido", "hemos ido", "habéis ido", "han ido"],
            future: ["[ir]é", "[ir]ás", "[ir]á", "[ir]emos", "[ir]éis", "[ir]án"]
        }
    },
    "jugar": {
        type: "stem-changing",
        forms: {
            present: ["j[ue]go", "j[ue]gas", "j[ue]ga", "jugamos", "jugáis", "j[ue]gan"],
            past: ["jugué", "jugaste", "jugó", "jugamos", "jugasteis", "jugaron"],
            perfect: ["he jugado", "has jugado", "ha jugado", "hemos jugado", "habéis jugado", "han jugado"],
            future: ["jugaré", "jugarás", "jugará", "jugaremos", "jugaréis", "jugarán"]
        }
    },
    "pedir": {
        type: "stem-changing-irregular",
        forms: {
            present: ["p[i]do", "p[i]des", "p[i]de", "pedimos", "pedís", "p[i]den"],
            past: ["pedí", "pediste", "p[i]dió", "pedimos", "pedisteis", "p[i]dieron"],
            perfect: ["he pedido", "has pedido", "ha pedido", "hemos pedido", "habéis pedido", "han pedido"],
            future: ["pediré", "pedirás", "pedirá", "pediremos", "pediréis", "pedirán"]
        }
    },
    "perder": {
        type: "stem-changing",
        forms: {
            present: ["p[ie]rdo", "p[ie]rdes", "p[ie]rde", "perdemos", "perdéis", "p[ie]rden"],
            past: ["perdí", "perdiste", "perdió", "perdimos", "perdisteis", "perdieron"],
            perfect: ["he perdido", "has perdido", "ha perdido", "hemos perdido", "habéis perdido", "han perdido"],
            future: ["perderé", "perderás", "perderá", "perderemos", "perderéis", "perderán"]
        }
    },
    "poner": {
        type: "irregular",
        forms: {
            present: ["pon[g]o", "pones", "pone", "ponemos", "ponéis", "ponen"],
            progressive: ["estoy poniendo", "estás poniendo", "está poniendo", "estamos poniendo", "estáis poniendo", "están poniendo"],
            past: ["p[us]e", "p[us]iste", "p[us]o", "p[us]imos", "p[us]isteis", "p[us]ieron"],
            perfect: ["he p[uest]o", "has p[uest]o", "ha p[uest]o", "hemos p[uest]o", "habéis p[uest]o", "han p[uest]o"],
            future: ["pon[dr]é", "pon[dr]ás", "pon[dr]á", "pon[dr]emos", "pon[dr]éis", "pon[dr]án"]
        }
    },
    "querer": {
        type: "stem-changing-irregular",
        forms: {
            present: ["qu[ie]ro", "qu[ie]res", "qu[ie]re", "queremos", "queréis", "qu[ie]ren"],
            past: ["qu[is]e", "qu[is]iste", "qu[is]o", "qu[is]imos", "qu[is]isteis", "qu[is]ieron"],
            perfect: ["he querido", "has querido", "ha querido", "hemos querido", "habéis querido", "han querido"],
            future: ["que[rr]é", "que[rr]ás", "que[rr]á", "que[rr]emos", "que[rr]éis", "que[rr]án"]
        }
    },
    "salir": {
        type: "irregular",
        forms: {
            present: ["sal[g]o", "sales", "sale", "salimos", "salís", "salen"],
            past: ["salí", "saliste", "salió", "salimos", "salisteis", "salieron"],
            perfect: ["he salido", "has salido", "ha salido", "hemos salido", "habéis salido", "han salido"],
            future: ["sal[dr]é", "sal[dr]ás", "sal[dr]á", "sal[dr]emos", "sal[dr]éis", "sal[dr]án"]
        }
    },
    "tener": {
        type: "irregular",
        forms: {
            present: ["ten[g]o", "t[i]enes", "t[i]ene", "tenemos", "tenéis", "t[i]enen"],
            progressive: ["estoy teniendo", "estás teniendo", "está teniendo", "estamos teniendo", "estáis teniendo", "están teniendo"],
            past: ["t[uv]e", "t[uv]iste", "t[uv]o", "t[uv]imos", "t[uv]isteis", "t[uv]ieron"],
            perfect: ["he tenido", "has tenido", "ha tenido", "hemos tenido", "habéis tenido", "han tenido"],
            future: ["ten[dr]é", "ten[dr]ás", "ten[dr]á", "ten[dr]emos", "ten[dr]éis", "ten[dr]án"]
        }
    },
    "venir": {
        type: "irregular",
        forms: {
            present: ["ven[g]o", "v[i]enes", "v[i]ene", "venimos", "venís", "v[i]enen"],
            progressive: ["estoy v[i]niendo", "estás v[i]niendo", "está v[i]niendo", "estamos v[i]niendo", "estáis v[i]niendo", "están v[i]niendo"],
            past: ["v[in]e", "v[in]iste", "v[in]o", "v[in]imos", "v[in]isteis", "v[in]ieron"],
            perfect: ["he venido", "has venido", "ha venido", "hemos venido", "habéis venido", "han venido"],
            future: ["ven[dr]é", "ven[dr]ás", "ven[dr]á", "ven[dr]emos", "ven[dr]éis", "ven[dr]án"]
        }
    },
    "ver": {
        type: "irregular",
        forms: {
            present: ["veo", "ves", "ve", "vemos", "v[e]is", "ven"],
            progressive: ["estoy viendo", "estás viendo", "está viendo", "estamos viendo", "estáis viendo", "están viendo"],
            past: ["v[i]", "viste", "v[io]", "vimos", "visteis", "vieron"],
            perfect: ["he v[ist]o", "has v[ist]o", "ha v[ist]o", "hemos v[ist]o", "habéis v[ist]o", "han v[ist]o"],
            future: ["veré", "verás", "verá", "veremos", "veréis", "verán"]
        }
    }
};
