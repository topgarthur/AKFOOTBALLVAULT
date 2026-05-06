/** Local showcase items (same fields as API products) for boots, balls, gloves category pages */

const boots = [
    ["Nike Phantom GX II Elite FG", "Elite fit with grippy texture for finishing and quick cuts on firm ground.", 13999],
    ["adidas Predator Accuracy.1 FG", "Control ribs and weighted forefoot for curl and power passes.", 12499],
    ["PUMA Ultra Ultimate FG", "Ultra-light speed boot with carbon-style plate for explosive sprinting.", 11800],
    ["Mizuno Morelia Neo IV FG", "Premium leather touch with classic slim silhouette for close control.", 13200],
    ["New Balance Furon V7 Pro FG", "Direct lace strike zone for clean shots on natural grass.", 10999],
    ["Nike Tiempo Legend X Elite FG", "Soft leather upper with quilted touch zones for midfield comfort.", 12999],
    ["adidas Copa Pure II.1 FG", "Modern leather boot with supportive cage for all-around play.", 11499],
    ["PUMA Future 7 Ultimate FG", "Adaptive compression band for lockdown and agility turns.", 11999],
    ["Nike Mercurial Vapor XVI Elite FG", "Low-profile speed plate with airy upper for wing play.", 14199],
    ["adidas X Crazyfast.1 FG", "Minimal upper with stability fins for straight-line pace.", 12699],
    ["Diadora Brasil Elite FG", "Italian leather craftsmanship with cushioned heel cup.", 9800],
    ["Umbro Velocita Alchemist Pro FG", "Lightweight synthetic with textured toe for dribbling.", 9200],
    ["Nike Phantom Luna II Elite FG", "Off-centre lacing for wider strike surface on FG pitches.", 13799],
    ["adidas Copa Mundial Team SG", "Legendary leather boot reborn with modern studs for soft ground.", 11899],
    ["PUMA King Ultimate FG", "Soft K-leather touch with stable base for creators.", 11200],
    ["Under Armour Clone Magnetico Pro FG", "Clone foam collar wraps the ankle for confident pivots.", 10499],
].map((row, i) => ({
    product_id: `local-boot-${i + 1}`,
    product_photo: `images/bo${i + 1}.avif`,
    product_name: row[0],
    product_description: row[1],
    product_cost: row[2],
}))

const balls = [
    ["FIFA Quality Pro Match Ball", "Thermo-bonded panels for stable flight and low water uptake.", 8900],
    ["UEFA Champions League Official", "Star panel design with textured outer for consistent spin.", 9500],
    ["Training Ball Hyper — Size 5", "Machine-stitched durability for daily sessions on grass or turf.", 3200],
    ["Street Match Ball", "Tough outer layer for concrete and small-sided games.", 2800],
    ["Elite Winter Ball", "High-visibility panels for cold-weather training.", 4200],
    ["Premier League Replica Ball", "Replica match feel with cushioned touch for practice.", 4500],
    ["Indoor Futsal Low-Bounce", "Reduced rebound for fast indoor close control.", 3500],
    ["Beach Soccer Soft Touch", "Foam-backed panels for sand play and headers.", 3100],
    ["Youth Academy Ball Size 4", "Lightweight build for younger players building technique.", 2400],
    ["Heritage Leather Panel Ball", "Classic stitched leather look with modern bladder.", 5200],
    ["Night Glow Training Ball", "Reflective accents for evening sessions under lights.", 3800],
    ["Women's Pro Match Ball", "Slightly lighter build tuned for elite women's pace of play.", 7600],
    ["Cup Final Edition Match Ball", "Limited trim with match-grade bladder and crisp panel seams.", 8800],
    ["Grassroots Club Pack Ball", "Bulk-friendly club ball with reinforced seams.", 2600],
    ["Goalkeeper Reaction Ball", "Slightly irregular bounce for reflex drills.", 2900],
    ["Recovery Ball — Soft Touch", "Extra padding for technical drills after injury return.", 3400],
].map((row, i) => {
    const n = i + 1
    const file = n === 13 ? "ball001.avif" : `b${n}.avif`
    return {
        product_id: `local-ball-${n}`,
        product_photo: `images/${file}`,
        product_name: row[0],
        product_description: row[1],
        product_cost: row[2],
    }
})

const gloves = [
    ["Reusch Pure Contact Gold X", "Sticky latex palm with tight negative cut for wet saves.", 7800],
    ["Nike Vapor Grip3 Promo", "Wrap wrist strap with mesh backhand for breathability.", 7200],
    ["adidas Predator Pro NC", "Hybrid cut with extended palm for modern shot-stoppers.", 8100],
    ["PUMA Ultra Grip 1 RC", "Roll finger volume with snug entry for confident catches.", 6900],
    ["Uhlsport Absolutgrip HN", "Classic German latex with supportive finger stays.", 7400],
    ["Sells Wrap Aqua", "All-weather latex suited for rainy league fixtures.", 7100],
    ["Elite Sport Aqua Hybrid", "Hybrid roll-negative blend for flexible hand shape.", 6600],
    ["One Glove Geo 3.0 MD", "Mid-density strap system with removable finger protection.", 6300],
    ["Renegade GK Vulcan Ignite", "Contact foam palm plus removable spine supports.", 5900],
    ["West Coast Quantum Lex", "Soft latex package with extended wrist for crosses.", 6800],
    ["HO Soccer Clone Phenomenon", "Negative roll mix with sticky palm for turf training.", 6200],
    ["Aviata Stretta Pro", "Snug wrist entry with textured punch zone.", 6400],
    ["STORELLI ExoShield Gladiator", "Armored backhand with flexible finger saves.", 8900],
    ["GK Icon Genesis II", "Budget-friendly match glove with 4mm palm stack.", 4800],
    ["Kaliaaer Nitrolite Pro", "Lightweight backhand with punch slider zone.", 6500],
    ["SP Fútbol No Goal Zero", "Flat cut training glove with durable palm for grass roots.", 5200],
].map((row, i) => ({
    product_id: `local-glove-${i + 1}`,
    product_photo: `images/g${i + 1}.jpg`,
    product_name: row[0],
    product_description: row[1],
    product_cost: row[2],
}))

export const LOCAL_SHOWCASE = {
    boots,
    balls,
    goalkeeper: gloves,
}
