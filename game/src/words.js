// A compact, hand-picked vocabulary. Every letter has several exits.
const vocabulary = `
acorn actor address adventure advice after again airplane alarm album alert alien alley almost alone almond alphabet anchor angel ankle ant apple apron arch arena arrow artist aspect atlas attic aunt autumn awake axe
bacon badge bag baker balloon banana band bank bark barrel basket bat bath beach bean bear beard beast bee bell belt berry bike bird biscuit blade blanket block boat body bolt bone book boot bottle bowl box brain branch bread brick bridge broom brush bubble bucket bug bulb bunny bus butter buzz
cabin cactus cake camera camp candle candy canoe cape card carpet carrot cart castle cat cave celery cereal chair chalk chance change cheese cherry chest chick city clam class clay clock cloud clown cluster coast coat cocoa coin comet cookie coral corn couch crab crane creek crisp cross crown cup curl
dad dance dart date dawn deer desk diamond dice dill diner dirt dish dock dog dollar dolphin door dot dough dove dragon drain dream dress drift drum duck dust dwarf
eagle ear earth east echo edge eel egg elbow elder element elephant elm ember emerald engine equal escape estate evening event exam example exit expert eye
fabric face fact fairy fan farm feather fence fern ferry field fig fin fire fish flag flame flash flower flute fly foam fog forest fork fox frame frog frost fruit fuel
game garden gate gecko gem ghost giant gift giraffe glass globe glove goat gold goose grape grass grief grill grin ground group grove gum
hair hall hammer hand harbor hare harm harp hat hawk hay hazel heart heat heel herb hill hinge hippo hive hobby honey hook hope horn horse hose hotel house
ice icicle idea igloo image inch ink inlet insect iron island itch ivory ivy
jacket jade jam jar jaw jazz jelly jewel jog join joke judge juice jump jungle jury
kangaroo kayak keep kettle key kick kidney kind king kiosk kiss kit kite kitten kiwi knee knit knob knot
lace ladder lake lamb lamp lantern lap late leaf leek lemon lens letter level library lid light lilac lime line link lion lizard loaf lock log loop lotus lunch lynx
machine magic magnet mail mango map marble market marsh mask mat maze meal melon metal milk mint mirror mist mitten mole moon moss moth mouse mouth mug mule music
nail name nap napkin nature neck needle nest net news night noodle north nose note novel nook nut
oak oat ocean octopus office oil olive onion opera orange orbit orchard organ otter oven owl oxen oyster
pack paddle page paint pan panda paper park parrot party path peach pear pea pebble pen pencil pepper piano pickle pie pine pink pipe pizza plane plant plum pocket pond pool poppy porch post pot potato prince prism puzzle
quack quad quail quake quart quartz queen quest queue quick quiet quilt quiz quote
rabbit race radio raft rain rainbow rake ranch rat raven ray reed reef rice ridge ring rink river road robin robot rock rocket roof root rope rose row rug rust
sack sage sail salt sand scale scarf school scoop seal seed sheep shell shelf ship shirt shoe shore silk skate sky sled slide slug smoke snail snake snow soap sock soda song soup spark spoon spruce squid stage stamp star stem stone stool storm stove straw stream string sugar sun swan swing
table tack tail tank tape tart taxi tea team tent test text thread thorn thumb tide tiger tile time toast tool tooth torch tower toy track trail train tram trap tray tree trick trout truck trunk tulip tuna tunnel turtle twig
udder umbrella uncle under undo uniform union unit unity upper urban urge urn use usher usual
valley value van vase vault velvet verb vest vet vine viola violet violin visit voice vote vowel voyage
waffle wagon wall wand wasp watch water wave wax web wedge whale wheat wheel whistle wick wild willow wind window wing winter wire wish wolf wood wool worm wrist
xenon xerox xylem xylitol xylophone
yacht yak yam yard yarn yawn year yeast yellow yoga yogurt yoke yokel yolk young youth
zany zebra zero zest zigzag zinc zipper zone zoo zoom zucchini
`;

const dictionary = new Set(vocabulary.trim().toUpperCase().split(/\s+/));
export const isWord = word => dictionary.has(word);
export const openers = ['APPLE', 'ROBOT', 'LANTERN', 'PEACH', 'CLOUD', 'WATER'];
