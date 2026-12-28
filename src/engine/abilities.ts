
export let ABIL: any;
export let ATYPE: any;

export function init() {
  ABIL = {
        clones: { name: "Shadow Clones", color: "#f90", cd: 10, type: "summon", tags: "naruto наруто клон клоны теневое клонирование copies", desc: "Naruto: creates clones that chase and hit the enemy, then vanish." },
        rasengan: { name: "Rasengan", color: "#6cf", cd: 7, type: "attack", tags: "naruto наруто расенган рывок шар dash spiral", desc: "Naruto: charges a spinning orb, dashes at the enemy and knocks them back. Misses deal nothing." },
        gojo: { name: "Domain: Infinite Void", color: "#7af", cd: 18, type: "domain", tags: "gojo годжо расширение территории domain замедление slow", desc: "Gojo: enemies inside the domain are slowed, cannot attack and take periodic damage." },
        sukuna: { name: "Domain: Malevolent Shrine", color: "#e22", cd: 18, type: "domain", tags: "sukuna сукуна расширение территории domain порезы slash", desc: "Sukuna: a storm of slashes hits everything inside the domain." },
        mahoraga: { name: "Divine General Mahoraga", color: "#ddd", cd: 22, type: "summon", tags: "megumi мегуми махорага призыв summon", desc: "Megumi: summons Mahoraga, a large ally with its own HP that hunts the enemy." },
        titan: { name: "Titan Shift", color: "#d54", cd: 20, type: "transform", tags: "attack on titan титан превращение рост size", desc: "Grow into a titan: bigger body and hitbox, more damage, speed and knockback." },
        deathnote: { name: "Death Note", color: "#f33", cd: 30, type: "special", tags: "тетрадь смерти death note kill убийство", desc: "Writes the enemy's name. After a delay: heavy damage, or instant death if their HP is low (bosses resist)." },
        purple: { name: "Hollow Purple", color: "#c4f", cd: 22, type: "attack", tags: "gojo годжо фиолетовый hollow purple синий красный", desc: "Gojo: blue and red spheres merge into a huge purple projectile." },
      };
  ATYPE = { attack: "Attack", summon: "Summon", domain: "Domain", transform: "Transform", special: "Special" };
}
