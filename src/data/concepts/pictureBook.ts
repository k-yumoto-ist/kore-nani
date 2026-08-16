import { catalog } from './helpers'

// 絵本・探し絵で見かける、日常語彙からこぼれやすい具体名詞。
const fantasy = catalog('ものがたり・ファンタジー', `
どらごん|ドラゴン|Dragon|🐉|むかしばなしに でてくる おおきな りゅうだよ||priority
ようせい|ようせい|Fairy|🧚|ちいさな はねで とぶ ものがたりの ひとだよ||priority
ごぶりん|ゴブリン|Goblin|👺|ものがたりに でてくる こびとの ような ものだよ||priority
おうじさま|おうじさま|Prince|🤴|おしろに すむ おとこの ひとだよ||priority
おひめさま|おひめさま|Princess|👸|おしろに すむ おんなの ひとだよ||priority
おうさま|おうさま|King|👑|くにを おさめる おとこの ひとだよ||priority
じょおうさま|じょおうさま|Queen|👸|くにを おさめる おんなの ひとだよ|女王|priority
きし|きし|Knight|🛡️|よろいを きて たたかう ひとだよ||priority
まほうつかい|まほうつかい|Wizard|🧙|まほうを つかう ものがたりの ひとだよ||priority
まじょ|まじょ|Witch|🧙‍♀️|まほうを つかう おんなの ひとだよ||priority
きょじん|きょじん|Giant|🗿|とても おおきな ものがたりの ひとだよ||priority
こびと|こびと|Dwarf (folklore)|🧝|ちいさな ものがたりの ひとだよ||priority
にんぎょ|にんぎょ|Mermaid|🧜|うみで くらす ひとの かたちの ものだよ||priority
かいぞく|かいぞく|Pirate|🏴‍☠️|ふねで たからを さがす ひとだよ||priority
てんし|てんし|Angel|👼|せなかに はねの ある ものだよ||priority
あくま|あくま|Demon|😈|ものがたりに でてくる こわい ものだよ||priority
おばけ|おばけ|Ghost|👻|しろくて ふわふわした ものだよ||priority
ゆうれい|ゆうれい|Ghost|👻|しんだ ひとの すがたと される ものだよ||priority
もんすたー|モンスター|Monster|👾|ものがたりに でてくる ふしぎな ものだよ|怪物|priority
ゆにこーん|ユニコーン|Unicorn|🦄|おでこに つのの ある うまみたいな ものだよ||priority
ぺがさす|ペガサス|Pegasus|🐎|はねの ある うまの ような ものだよ||priority
とろーる|トロール|Troll (folklore)|👹|ものがたりに でてくる おおきな ものだよ||priority
おおかみおとこ|おおかみおとこ|Werewolf|🐺|おおかみの すがたに なる ものだよ||priority
きゅうけつき|きゅうけつき|Vampire|🧛|よるに でてくる ものがたりの ものだよ||priority
まほうのつえ|まほうの つえ|Magic wand|🪄|まほうを つかう ときの つえだよ||priority
まほうのほうき|まほうの ほうき|Flying broomstick|🧹|まほうつかいが のる ほうきだよ||priority
まほうのらんぷ|まほうの ランプ|Aladdin|🪔|こすると ふしぎな ものが でてくる ランプだよ||priority
まほうのかがみ|まほうの かがみ|Magic mirror|🪞|ものがたりに でてくる ふしぎな かがみだよ||priority
まほうのほん|まほうの ほん|Spell book|📖|まほうの ことばが かいてある ほんだよ||priority
おとぎばなし|おとぎばなし|Fairy tale|📚|ふしぎな ものがたりだよ||priority
たからもの|たからもの|Treasure|💎|たいせつに かくしてある ものだよ||priority
たからのちず|たからの ちず|Treasure map|🗺️|たからの ばしょを しめす ちずだよ||priority
ひみつのとびら|ひみつの とびら|Secret passage|🚪|かくれていて みつけにくい とびらだよ||priority
おしろのとう|おしろの とう|Tower|🏰|おしろに ついている たかい たてものだよ||priority

`)

const storyAnimals = catalog('どうぶつ', `
ねずみ|ねずみ|Mouse|🐭|ちいさくて しっぽの ながい どうぶつだよ|ネズミ,鼠|priority
ろば|ろば|Donkey|🫏|うまに にている みみの ながい どうぶつだよ|ロバ,驢馬|priority
`)

const oldThings = catalog('むかしのもの', `
いとぐるま|糸車|Spinning wheel|🧵|いとを つむぐ むかしの どうぐだよ|糸車|priority
はたおりき|はたおりき|Loom|🧶|ぬのを おる むかしの どうぐだよ||priority
ろうそくだい|ろうそくだい|Candlestick|🕯️|ろうそくを たてる だいだよ||priority
しょくだい|しょくだい|Candelabrum|🕯️|ろうそくを たてる ものだよ||priority
らんたん|ランタン|Lantern|🏮|よるを あかるくする あかりだよ||priority
ちょうちん|ちょうちん|Paper lantern|🏮|ひを いれて つるす あかりだよ||priority
かいちゅうどけい|かいちゅうどけい|Pocket watch|⌚|ポケットに いれる とけいだよ||priority
すなどけい|すなどけい|Hourglass|⌛|すなが おちる とけいだよ||priority
ふりこどけい|ふりこどけい|Pendulum clock|🕰️|おもりが ゆれて うごく とけいだよ||priority
ちくおんき|ちくおんき|Phonograph|📻|おとを きく むかしの きかいだよ||priority
おるごーる|オルゴール|Music box|🎵|はこを あけると おとが なるよ||priority
たいぷらいたー|タイプライター|Typewriter|⌨️|キーを おして もじを うつ きかいだよ||priority
はねぺん|はねペン|Quill|🪶|とりの はねで もじを かく ペンだよ||priority
まきもの|まきもの|Scroll|📜|くるくる まいた かみだよ||priority
いんくつぼ|インクつぼ|Inkwell|🖋️|ペンの インクを いれる つぼだよ||priority
ふるいほん|ふるい ほん|Antique book|📕|むかしから ある ほんだよ||priority
たからばこ|たからばこ|Treasure chest|🧰|たからを いれる はこだよ|宝箱|priority
きばこ|木箱|Wooden box|📦|きで できた はこだよ||priority
たる|たる|Barrel|🛢️|ものを いれる まるい はこだよ||priority
かじ|かじ|Ship's wheel|⚓|ふねの すすむ ほうこうを かえる ものだよ||priority
だんろ|だんろ|Fireplace|🔥|へやを あたためる ひだよ||priority
かまど|かまど|Hearth|🔥|ひを たいて りょうりする ばしょだよ||priority
ゆりかご|ゆりかご|Cradle|🛏️|あかちゃんを ねかせる かごだよ||priority
ろっきんぐちぇあ|ロッキングチェア|Rocking chair|🪑|ゆらゆら ゆれる いすだよ||priority
よろい|よろい|Armour|🛡️|からだを まもる かたい ふくだよ||priority
かぶと|かぶと|Helmet|⛑️|あたまを まもる かぶりものだよ||priority
たて|たて|Shield|🛡️|たたかいで からだを まもる ものだよ||priority
つるぎ|つるぎ|Sword|⚔️|むかしの たたかいの どうぐだよ||priority
たいほう|大砲|Cannon|💣|おおきな たまを うつ どうぐだよ|大砲|priority
らっぱじゅう|ラッパ銃|Blunderbuss|🔫|むかしの じゅうだよ||priority

`)

const seaTools = catalog('うみ・つり', `
いかり|錨|Anchor|⚓|ふねを とめる おもりだよ|錨,碇|priority
りーる|リール|Fishing reel|🎣|つりいとを まく どうぐだよ||priority
つりばり|つりばり|Fish hook|🪝|さかなを つる とがった はりだよ||priority
つりいと|つりいと|Fishing line|🧵|つりざおに つける いとだよ||priority
うき|うき|Fishing float|🎣|さかなが くいつくと しずむ ものだよ||priority
えさ|えさ|Bait|🪱|さかなを おびきよせる ものだよ||priority
たも|たも|Landing net|🥅|つった さかなを すくう あみだよ||priority
ぼーと|ボート|Boat|🚣|みずに うかぶ ちいさな ふねだよ||priority
かぬー|カヌー|Canoe|🛶|パドルで こぐ ほそい ふねだよ||priority
かいぞくせん|かいぞくせん|Pirate ship|🏴‍☠️|かいぞくが のる ふねだよ||priority
せんすいかん|せんすいかん|Submarine|🚢|みずの なかを すすむ ふねだよ||priority
はんせん|帆船|Sailing ship|⛵|かぜで ほを うごかして すすむ ふねだよ|帆船|priority
ますと|マスト|Mast (sailing)|⛵|ふねの ほを たてる ぼうだよ||priority
ほ|帆|Sail|⛵|かぜを うけて ふねを すすめる ぬのだよ||priority
おーる|オール|Oar|🚣|ふねを こぐ ながい ぼうだよ||priority
ぱどる|パドル|Paddle|🛶|みずを こぐ どうぐだよ||priority
うきわ|うきわ|Lifebuoy|🛟|みずに うかぶ わっかだよ||priority
きゅうめいどうい|きゅうめいどうい|Life jacket|🦺|みずで おぼれないように きる ものだよ||priority
ぶい|ブイ|Buoy|🔴|うみに うかべる しるしだよ||priority
とうだい|灯台|Lighthouse|🌊|ふねに みちを しらせる たかい たてものだよ|灯台|priority
ふなのはんどる|ふねの ハンドル|Ship's wheel|⚓|ふねを うごかす ハンドルだよ||priority
ろーぷ|ロープ|Rope|🪢|ものを しばる ながい ひもだよ||priority
いかだ|いかだ|Raft|🛶|きなどを くんで つくる ふねだよ||priority
ふねのべる|ふねの ベル|Ship's bell|🔔|ふねで おとを しらせる ベルだよ||priority
しゅもくざめ|シュモクザメ|Hammerhead shark|🦈|あたまが よこに ひろい さめだよ|撞木鮫|priority
ろぶすたー|ロブスター|Lobster|🦞|おおきな はさみの ある えびだよ||priority
えい|えい|Stingray|🐟|ひらたい からだの うみの いきものだよ||priority
うつぼ|うつぼ|Moray eel|🐍|いわの すきまに すむ ながい さかなだよ||priority
かじき|かじき|Billfish|🐟|くちばしが ながい さかなだよ||priority
かます|かます|Barracuda|🐟|はの するどい さかなだよ||priority
せいうち|セイウチ|Walrus|🦭|ながい きばの ある うみの どうぶつだよ||priority
やどかり|やどかり|Hermit crab|🐚|かいがらを すみかにする かにだよ||priority
なまこ|なまこ|Sea cucumber|🥒|うみの そこに いる ながい いきものだよ||priority
うに|うに|Sea urchin|🟣|とげとげした うみの いきものだよ||priority
ほたて|ほたて|Scallop|🐚|おおきな かいの なかみだよ||priority
まきがい|まきがい|Sea snail|🐚|ぐるぐるの からを もつ かいだよ||priority
`)

const containers = catalog('いれもの・うつわ', `
ごぶれっと|ゴブレット|Goblet|🍷|あしの ついた のみものの うつわだよ|ごぶれっと|priority
てぃーぽっと|ティーポット|Teapot|🫖|おちゃを いれて そそぐ うつわだよ||priority
ぽっと|ポット|Pot (container)|🫖|のみものを いれて そそぐ いれものだよ|ポット|priority
きゅうす|急須|Teapot|🫖|おちゃを いれて そそぐ どうぐだよ|急須|priority
ぴっちゃー|ピッチャー|Pitcher (container)|🥛|のみものを いれて そそぐ うつわだよ||priority
つぼ|つぼ|Jar|🏺|ものを いれる くちの ひろい うつわだよ||priority
びん|びん|Bottle|🍾|のみものなどを いれる いれものだよ||priority
じゃー|ジャー|Jar (container)|🫙|たべものを いれて おく いれものだよ||priority
ぼとる|ボトル|Bottle|🍼|のみものを いれる いれものだよ||priority
まぐかっぷ|マグカップ|Mug|☕|もちての ついた コップだよ||priority
わいんぐらす|ワイングラス|Wine glass|🍷|あしの ついた ほそい グラスだよ||priority
ぐらす|グラス|Drinking glass|🥛|のみものを いれる ガラスの うつわだよ||priority
おおざら|大皿|Platter|🍽️|たくさんの りょうりを のせる さらだよ||priority
とれー|トレー|Tray|🍽️|うつわを のせて はこぶ ばんだよ||priority
おぼん|おぼん|Serving tray|🍱|たべものを のせて はこぶ ばんだよ||priority
ばすけっと|バスケット|Basket|🧺|ものを いれて はこぶ かごだよ||priority
はこ|はこ|Box|📦|ものを いれる しかくい いれものだよ||priority
かん|かん|Tin can|🥫|かたい かみの いれものだよ||priority
うえきばち|植木鉢|Flowerpot|🪴|はなや きを うえる うつわだよ|植木鉢|priority
`)

const clothes = catalog('ふく・かざり', `
はいひーる|ハイヒール|High-heeled shoe|👠|かかとが たかい くつだよ|ハイヒール|priority
ぶーつ|ブーツ|Boot|👢|あしを おおう ながい くつだよ|ブーツ|priority
さんだる|サンダル|Sandal|👡|あしが みえる なつの くつだよ||priority
すりっぱ|スリッパ|Slipper|🥿|いえの なかで はく くつだよ||priority
ろーふぁー|ローファー|Loafer|👞|ひもが ない くつだよ||priority
どれす|ドレス|Dress|👗|おんなの ひとが きる ながい ふくだよ||priority
がうん|ガウン|Gown|🥋|ゆったりした ながい ふくだよ||priority
ろーぶ|ローブ|Robe|🧥|からだに かける ながい ふくだよ||priority
まんと|マント|Cape|🦸|せなかに かける ひらひらの ふくだよ||priority
けーぷ|ケープ|Cape|🧣|かたに かける みじかい ふくだよ||priority
べすと|ベスト|Vest|🦺|そでの ない うわぎだよ||priority
じゃけっと|ジャケット|Jacket|🧥|うえに はおる ふくだよ||priority
ちょうねくたい|ちょうネクタイ|Bow tie|🎀|ちょうちょの かたちの ネクタイだよ||priority
ねくたい|ネクタイ|Necktie|👔|くびに むすぶ かざりだよ||priority
べると|ベルト|Belt|🧷|こしに まく ひもだよ||priority
さすぺんだー|サスペンダー|Suspenders|👖|ずぼんを つる ひもだよ||priority
ぶれすれっと|ブレスレット|Bracelet|📿|うでに つける かざりだよ||priority
いやりんぐ|イヤリング|Earring|💎|みみに つける かざりだよ||priority
ぴあす|ピアス|Earring|💎|みみに つける かざりだよ||priority
ぶろーち|ブローチ|Brooch|📌|ふくに つける かざりだよ||priority
おうかん|王冠|Crown|👑|あたまに かぶる かざりだよ|王冠|priority
てぃあら|ティアラ|Tiara|👑|おひめさまが つける かざりだよ||priority
かみかざり|髪飾り|Hair ornament|🌸|かみに つける かざりだよ|髪飾り|priority
かんざし|かんざし|Kanzashi|📍|かみに さす かざりだよ||priority
ひがさ|日傘|Parasol|🌂|ひざしを さえぎる かさだよ|日傘|priority
すてっき|ステッキ|Walking stick|🦯|てで もつ ながい つえだよ||priority
`)

const appearance = catalog('からだ・みため', `
まきげ|巻き毛|Curly hair|🧑‍🦱|くるくる まいた かみの けだよ|巻き毛|priority
みつあみ|三つ編み|Braid|👧|かみを みっつに わけて あんだ ものだよ|三つ編み|priority
おさげ|おさげ|Pigtail|👧|かみを ふたつに むすんだ ものだよ||priority
ぽにーてーる|ポニーテール|Ponytail|👱|かみを うしろで ひとつに むすんだ ものだよ||priority
ちょんまげ|ちょんまげ|Chonmage|🧑|むかしの おとこの ひとの かみがただよ||priority
ひげ|ひげ|Facial hair|🧔|くちや あごに はえる けだよ||priority
くちひげ|口ひげ|Moustache|🧔|くちの うえに はえる ひげだよ|口髭|priority
くし|くし|Comb|🪮|かみを ととのえる どうぐだよ|櫛|priority
しっぽ|しっぽ|Tail|🐒|どうぶつの おしりから のびる ものだよ||priority
たてがみ|たてがみ|Mane|🦁|ライオンなどの くびの けだよ||priority
つの|角|Horn|🦄|あたまから はえる かたい ものだよ|角|priority
しかのつの|鹿の角|Antler|🦌|しかの あたまに はえる つのだよ|鹿の角|priority
きば|牙|Fang|🐘|どうぶつの くちから でる とがった はだよ|牙|priority
くちばし|嘴|Beak|🐦|とりの くちだよ|嘴|priority
つばさ|翼|Wing|🪽|とりなどが とぶ ための ものだよ|翼|priority
はね|羽|Feather|🪶|とりの からだを おおう ものだよ|羽|priority
ひれ|鰭|Fin|🐟|さかなが およぐ ための ものだよ|鰭|priority
えら|鰓|Gill|🐟|さかなが いきを する ところだよ|鰓|priority
うろこ|鱗|Scale (fish)|🐟|さかなの からだを おおう かたい ものだよ|鱗|priority
こうら|甲羅|Shell (zoology)|🐢|かめなどの せなかを おおう かたい ものだよ|甲羅|priority
から|殻|Shell|🐚|たまごや かいを おおう かたい ものだよ|殻|priority
かにのはさみ|かにの はさみ|Crab claw|🦀|かにの ものを はさむ ところだよ|蟹の鋏|priority
かぎづめ|かぎづめ|Talons|🦅|とりなどの とがった つめだよ||priority
つめ|爪|Claw|💅|ゆびの さきに ある かたい ところだよ|爪|priority
ひづめ|蹄|Hoof|🐴|うまなどの あしの かたい ところだよ|蹄|priority
にくきゅう|肉球|Paw pad|🐾|ねこなどの あしの やわらかい ところだよ|肉球|priority
ほおぶくろ|頬袋|Cheek pouch|🐹|ハムスターが たべものを いれる ほっぺだよ|頬袋|priority
しまもよう|しまもよう|Stripe (pattern)|🦓|しましまの もようだよ||priority
みずたま|水玉|Polka dot|🔵|まるい てんてんの もようだよ|水玉|priority
まだら|まだら|Spotted pattern|🐆|いろが まばらな もようだよ||priority
ぶち|ぶち|Piebald|🐄|いろの ちがう まだらの もようだよ||priority
`)

const signs = catalog('みため・しるし', `
あしあと|足あと|Footprint|👣|あるいた あとに のこる あしの かたちだよ|足跡,足あと|priority
てがた|手形|Handprint|🖐️|てを おした あとだよ|手形|priority
にくきゅうのあと|肉球のあと|Paw print|🐾|どうぶつの あしの あとだよ||priority
たいやのあと|タイヤのあと|Tire track|🛞|くるまの タイヤが のこす あとだよ||priority
かげ|影|Shadow|🌑|ひかりで できる ひとの かたちだよ|影|priority
しるえっと|シルエット|Silhouette|👤|ものの くろい かたちだよ||priority
きずあと|きずあと|Scar|🩹|けがが なおった あとだよ||priority
はーと|ハート|Heart symbol|❤️|こころの かたちの しるしだよ||priority
ほしがた|星形|Star shape|⭐|ほしの かたちだよ|星形|priority
まる|丸|Circle|⚪|まんまるの かたちだよ|丸|priority
さんかく|三角|Triangle|🔺|かどが みっつの かたちだよ|三角|priority
しかく|四角|Square|⬜|かどが よっつの かたちだよ|四角|priority
ひしがた|菱形|Rhombus|🔶|ひしの かたちだよ|菱形|priority
うずまき|渦巻き|Spiral|🌀|ぐるぐる まいた かたちだよ|渦巻き|priority
しましま|縞模様|Stripe (pattern)|🦓|しまの もようだよ|縞模様|priority
ちぇっく|チェック|Check pattern|🏁|たてよこに ならんだ もようだよ||priority
ぎざぎざ|ギザギザ|Zigzag|⚡|かどが つづく かたちだよ||priority
なみなみ|波々|Wavy line|〰️|なみの ような かたちだよ||priority
ぐねぐね|グネグネ|Wavy line|〰️|まがりながら つづく かたちだよ||priority
`)

const crafts = catalog('さいほう・てしごと', `
けいと|毛糸|Yarn|🧶|あみものに つかう ふとい いとだよ|毛糸|priority
ひも|紐|Cord|🪢|ものを むすぶ ながい ものだよ|紐|priority
ぬの|布|Textile|🧶|ふくなどを つくる やわらかい ものだよ|布|priority
れーす|レース|Lace|🧶|あなあきの きれいな ぬのだよ||priority
はり|針|Sewing needle|🪡|いとを とおして ぬう どうぐだよ|針|priority
まちばり|待ち針|Pin|📍|ぬのを とめる ちいさな はりだよ|待ち針|priority
あみばり|編み針|Knitting needle|🧶|けいとを あむ ながい はりだよ|編み針|priority
かぎばり|かぎ針|Crochet hook|🪝|けいとを あむ かぎの ついた はりだよ|かぎ針|priority
いとまき|糸巻き|Spool|🧵|いとを まいて おく ものだよ|糸巻き|priority
ぼびん|ボビン|Bobbin|🧵|ミシンの いとを まく ものだよ||priority
ゆびぬき|指ぬき|Thimble|🧵|はりから ゆびを まもる ものだよ|指ぬき|priority
ぴんくっしょん|ピンクッション|Pin cushion|📌|はりを さして おく ものだよ||priority
ふぁすなー|ファスナー|Zipper|🤐|ふくを ひらいたり しめたりする ものだよ||priority
ちゃっく|チャック|Zipper|🤐|ふくを しめる ものだよ||priority
ばっくる|バックル|Buckle|🔗|ベルトを とめる ものだよ||priority
ほっく|ホック|Snap fastener|🔘|ふくを とめる ちいさな ものだよ||priority
みしん|ミシン|Sewing machine|🧵|ぬのを ぬう きかいだよ||priority
さいほうばこ|裁縫箱|Sewing box|🧰|ぬう どうぐを いれる はこだよ|裁縫箱|priority
ししゅう|刺繍|Embroidery|🧵|ぬのに いとで えを かくことだよ|刺繍|priority
`)

const musicStage = catalog('おんがく・ぶたい', `
べる|ベル|Bell|🔔|ふると きれいな おとが なるよ|ベル|priority
すず|鈴|Bell|🔔|ふると りんりん おとが なるよ|鈴|priority
こだいこ|小太鼓|Snare drum|🥁|たたいて おとを だす ちいさい たいこだよ||priority
おおだいこ|大太鼓|Bass drum|🥁|たたいて おとを だす おおきい たいこだよ||priority
しんばる|シンバル|Cymbal|🥁|たたくと おおきな おとが する ものだよ||priority
たんばりん|タンバリン|Tambourine|🥁|ふって ならす まるい がっきだよ||priority
とらいあんぐる|トライアングル|Triangle (musical instrument)|🔺|たたいて ならす さんかくの がっきだよ||priority
かすたねっと|カスタネット|Castanets|👏|あわせて たたく がっきだよ||priority
まらかす|マラカス|Maraca|🪇|ふると しゃかしゃか なる がっきだよ||priority
もっきん|木琴|Xylophone|🎹|きの いたを たたく がっきだよ|木琴|priority
てっきん|鉄琴|Glockenspiel|🎼|きんぞくの いたを たたく がっきだよ|鉄琴|priority
しろふぉん|シロフォン|Xylophone|🎹|いたを たたいて ならす がっきだよ||priority
おるがん|オルガン|Organ (music)|🎹|けんばんを おして ならす がっきだよ||priority
ばいおりん|バイオリン|Violin|🎻|ゆみで いとを こする がっきだよ||priority
ちぇろ|チェロ|Cello|🎻|おおきな バイオリンの ような がっきだよ||priority
はーぷ|ハープ|Harp|🎼|いとを ゆびで はじく がっきだよ||priority
ふるーと|フルート|Flute|🎶|よこに くわえて ふく がっきだよ||priority
らっぱ|ラッパ|Trumpet|🎺|くちで ふいて ならす がっきだよ||priority
とろんぼーん|トロンボーン|Trombone|🎺|ながい くだの がっきだよ||priority
あこーでぃおん|アコーディオン|Accordion|🪗|ひろげたり ちぢめたりして ならす がっきだよ||priority
ばれりーな|バレリーナ|Ballerina|🩰|バレエを おどる おんなの ひとだよ|バレリーナ|priority
ばれえしゅーず|バレエシューズ|Ballet shoes|🩰|バレエで はく やわらかい くつだよ||priority
ちゅちゅ|チュチュ|Tutu|🩰|バレエで きる ふわふわの スカートだよ||priority
ぶたい|舞台|Stage (theatre)|🎭|おしばいを する ひろい ばしょだよ|舞台|priority
`)

const toysExtra = catalog('しかけ・おもちゃ', `
びっくりばこ|びっくり箱|Jack-in-the-box|🎁|はこを あけると おもちゃが とびだすよ|びっくり箱|priority
ろっきんぐほーす|ロッキングホース|Rocking horse|🐴|ゆらゆら ゆれる うまの おもちゃだよ||priority
きばのおもちゃ|木馬のおもちゃ|Toy horse|🐴|うまの かたちの おもちゃだよ||priority
ぱぺっと|パペット|Puppet|🧸|てを いれて うごかす にんぎょうだよ||priority
まりおねっと|マリオネット|Marionette|🪆|いとで うごかす にんぎょうだよ||priority
ゆびにんぎょう|指人形|Finger puppet|🧸|ゆびに はめて あそぶ にんぎょうだよ||priority
おもちゃのへいたい|おもちゃの へいたい|Toy soldier|🪖|へいたいの かたちの おもちゃだよ||priority
みにかー|ミニカー|Toy car|🚗|ちいさな くるまの おもちゃだよ||priority
びーだま|ビー玉|Marble (toy)|🔵|ころがして あそぶ まるい たまだよ|ビー玉|priority
おはじき|おはじき|Ohajiki|🔵|ゆびで はじいて あそぶ ちいさな たまだよ||priority
よーよー|ヨーヨー|Yo-yo|🪀|ひもで つながった たまを うごかす おもちゃだよ||priority
ぜんまいおもちゃ|ぜんまい おもちゃ|Wind-up toy|🧸|ぜんまいを まくと うごく おもちゃだよ||priority
かざぐるま|かざぐるま|Pinwheel|🌈|かぜで くるくる まわる おもちゃだよ||priority
ままごとのれじ|ままごとの レジ|Toy cash register|🧾|おみせやさんごっこで つかう おもちゃだよ||priority
おもちゃのきしゃ|おもちゃの 汽車|Toy locomotive|🚂|きしゃの かたちの おもちゃだよ||priority
おもちゃのふね|おもちゃの 船|Toy boat|⛵|ふねの かたちの おもちゃだよ||priority
おもちゃのひこうき|おもちゃの 飛行機|Toy airplane|✈️|ひこうきの かたちの おもちゃだよ||priority
おもちゃのどうぶつ|おもちゃの 動物|Animal toy|🧸|どうぶつの かたちの おもちゃだよ||priority
しゃてき|射的|Shooting gallery|🎯|まとを ねらう あそびだよ|射的|priority
まと|的|Target (shooting)|🎯|ねらって あてる しるしだよ|的|priority
ふくわらい|福笑い|Fukuwarai|🙂|かおの ぱーつを おいて あそぶよ|福笑い|priority
かるた|かるた|Karuta|🃏|えや ことばの かーどで あそぶよ||priority
ふえ|笛|Whistle|📯|くちで ふいて おとを だす どうぐだよ|笛|priority
しゃみせん|三味線|Shamisen|🎶|さんぼんの いとを はじく がっきだよ|三味線|priority
たいしょう|台上|Pedestal|🪜|ものを たかく みせる だいだよ|台|priority
かざりだな|飾り棚|Display case|🗄️|おきものを かざる たなだよ|飾り棚|priority
じょうまえ|錠前|Padlock|🔒|とびらを しめる かぎの ついた ものだよ|錠前|priority
かぎあな|鍵穴|Keyhole|🔑|かぎを いれる あなの ことだよ|鍵穴|priority
ぬいぐるみのくま|ぬいぐるみの くま|Teddy bear|🧸|くまの かたちの おもちゃだよ|熊のぬいぐるみ|priority
もうふ|毛布|Blanket|🛌|からだに かける あたたかい ものだよ|毛布|priority
しーつ|シーツ|Bed sheet|🛏️|ベッドに しく ぬのだよ||priority
くっしょん|クッション|Cushion|🛋️|すわる ときに しく やわらかい ものだよ||priority
じゅうたん|絨毯|Carpet|🧶|ゆかに しく ぶあつい ぬのだよ|絨毯|priority
らんぷしぇーど|ランプシェード|Lampshade|💡|ランプの ひかりを おおう かさだよ||priority
えんとつ|煙突|Chimney|🏠|けむりを そとへ だす くだだよ|煙突|priority
かべかけ|壁掛け|Wall hanging|🖼️|かべに かけて かざる ものだよ|壁掛け|priority
がくぶち|額縁|Picture frame|🖼️|えや しゃしんを いれる ふちだよ|額縁|priority
しゃしんたて|写真立て|Photo frame|🖼️|しゃしんを たてて かざる ものだよ|写真立て|priority
おきもの|置き物|Ornament|🏺|へやに おいて かざる ものだよ|置き物|priority
はなのかびん|花の花瓶|Flower vase|💐|はなを いける うつわだよ|花瓶|priority
ふうりん|風鈴|Wind chime|🎐|かぜで すずの おとが なる ものだよ|風鈴|priority
`)

export const pictureBook = [...fantasy, ...storyAnimals, ...oldThings, ...seaTools, ...containers, ...clothes, ...appearance, ...signs, ...crafts, ...musicStage, ...toysExtra]
