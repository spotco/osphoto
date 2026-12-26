var FNTS = {
	"subsetNames": [
		"Latin-1",
		"Latin Ext. A",
		"Greek",
		"Cyrillic",
		"Hebrew",
		"Arabic",
		"Hangul",
		"Chi-Jap-Kor",
		"Tibetan",
		"Devanagari",
		"Malayalam",
		"Thai",
		"Khmer",
		"Vietnamese",
		"Bengali",
		"Geʽez",
		"Emoji"
	],
	"cats": [
		"Blackletter",
		"Calligraphic",
		"Comic",
		"Dingbat",
		"Display",
		"Grunge",
		"Handdrawn",
		"Monospaced",
		"Novelty",
		"Pixel",
		"Programming",
		"Retro",
		"Sans Serif",
		"Script",
		"Serif",
		"Slab Serif",
		"Stencil",
		"Typewriter"
	],
	"list": [
		"DejaVu Sans,Book,DejaVuSans,73791,12,fs/DejaVuSans.otf",
		"DejaVu Sans,Bold,DejaVuSans-Bold,73791,12,fs/DejaVuSans-Bold.ttf",
		"DejaVu Sans Mono,Book,DejaVuSansMono,65583,7,fs/DejaVuSansMono.otf",
		"DejaVu Sans Mono,Bold,DejaVuSansMono-Bold,65583,7,fs/DejaVuSansMono-Bold.ttf",
		"DejaVu Sans Mono,Oblique,DejaVuSansMono-Oblique,65551,7,fs/DejaVuSansMono-Oblique.ttf",
		"DejaVu Sans Mono,Bold Oblique,DejaVuSansMono-BoldOblique,65551,7,fs/DejaVuSansMono-BoldOblique.ttf",
		"Liberation Sans,Regular,LiberationSans,8223,12,fs/LiberationSans-Regular.ttf",
		"Liberation Sans,Bold,LiberationSans-Bold,8223,12,fs/LiberationSans-Bold.ttf",
		"Liberation Sans,Italic,LiberationSans-Italic,8223,12,fs/LiberationSans-Italic.ttf",
		"Liberation Sans,Bold Italic,LiberationSans-BoldItalic,8223,12,fs/LiberationSans-BoldItalic.ttf",
		"Liberation Serif,Regular,LiberationSerif,8223,14,fs/LiberationSerif-Regular.ttf",
		"Liberation Serif,Bold,LiberationSerif-Bold,8223,14,fs/LiberationSerif-Bold.ttf",
		"Liberation Serif,Italic,LiberationSerif-Italic,8223,14,fs/LiberationSerif-Italic.ttf",
		"Liberation Serif,Bold Italic,LiberationSerif-BoldItalic,8223,14,fs/LiberationSerif-BoldItalic.ttf",
		"Righteous,Regular,Righteous-Regular,8223,4,fs/Righteous-Regular.ttf"
	]
};


var LNKS = [];

/** OSPhoto offline translation database. */

var LNG = {
	"langs": [
		{
			"name": "English",
			"code": "en",
			"table": 0
		},
		{
			"name": "Česky",
			"code": "cs",
			"table": 1
		},
		{
			"name": "Español",
			"code": "es",
			"table": 2
		},
		{
			"name": "Deutsch",
			"code": "de",
			"table": 3
		},
		{
			"name": "Français",
			"code": "fr",
			"table": 4
		},
		{
			"name": "Ελληνικά",
			"code": "el",
			"table": 5
		},
		{
			"name": "العربية",
			"code": "ar",
			"table": 6
		},
		{
			"name": "Português",
			"code": "pt",
			"table": 7
		},
		{
			"name": "Русский",
			"code": "ru",
			"table": 8
		},
		{
			"name": "Українська",
			"code": "uk",
			"table": 9
		},
		{
			"name": "עברית",
			"code": "he",
			"table": 10
		},
		{
			"name": "Hrvatski",
			"code": "hr",
			"table": 11
		},
		{
			"name": "Italiano",
			"code": "it",
			"table": 12
		},
		{
			"name": "Română",
			"code": "ro",
			"table": 13
		},
		{
			"name": "Nederlands",
			"code": "nl",
			"table": 14
		},
		{
			"name": "Svenska",
			"code": "sv",
			"table": 15
		},
		{
			"name": "Dansk",
			"code": "da",
			"table": 16
		},
		{
			"name": "Suomi",
			"code": "fi",
			"table": 17
		},
		{
			"name": "Slovenščina",
			"code": "sl",
			"table": 18
		},
		{
			"name": "Türkçe",
			"code": "tr",
			"table": 19
		},
		{
			"name": "Polski",
			"code": "pl",
			"table": 20
		},
		{
			"name": "Bahasa Indonesia",
			"code": "id",
			"table": 21
		},
		{
			"name": "简体中文",
			"code": "zh-CN",
			"table": 22
		},
		{
			"name": "繁体中文",
			"code": "zh-CHT",
			"table": 23
		},
		{
			"name": "ภาษาไทย",
			"code": "th",
			"table": 24
		},
		{
			"name": "日本語",
			"code": "ja",
			"table": 25
		},
		{
			"name": "한국어",
			"code": "ko",
			"table": 26
		},
		{
			"name": "Português do Brasil",
			"code": "pt-BR",
			"table": 27
		},
		{
			"name": "Magyar",
			"code": "hu",
			"table": 28
		},
		{
			"name": "Македонски",
			"code": "mk",
			"table": 29
		},
		{
			"name": "Slovenčina",
			"code": "sk",
			"table": 30
		},
		{
			"name": "Tiếng Việt",
			"code": "vi",
			"table": 31
		},
		{
			"name": "Български език",
			"code": "bg",
			"table": 32
		},
		{
			"name": "Српски језик",
			"code": "sr",
			"table": 33
		},
		{
			"name": "Shqip",
			"code": "sq",
			"table": 34
		},
		{
			"name": "தமிழ்",
			"code": "ta",
			"table": 35
		},
		{
			"name": "བོད་ཡིག",
			"code": "bo",
			"table": 36
		},
		{
			"name": "Català",
			"code": "ca",
			"table": 37
		},
		{
			"name": "Norsk",
			"code": "no",
			"table": 38
		},
		{
			"name": "Tagalog",
			"code": "tl",
			"table": 39
		},
		{
			"name": "Eesti",
			"code": "et",
			"table": 40
		},
		{
			"name": "Lietuvių",
			"code": "lt",
			"table": 41
		},
		{
			"name": "کوردیی ناوەندی",
			"code": "ckb",
			"table": 42
		},
		{
			"name": "فارسی",
			"code": "fa",
			"table": 43
		},
		{
			"name": "Esperanto",
			"code": "eo",
			"table": 44
		},
		{
			"name": "ߒߞߏ",
			"code": "nqo",
			"table": 45
		},
		{
			"name": "ქართული",
			"code": "ka",
			"table": 46
		},
		{
			"name": "Қазақша",
			"code": "kk",
			"table": 47
		},
		{
			"name": "Русиньскый",
			"code": "rue",
			"table": 48
		},
		{
			"name": "ພາສາລາວ",
			"code": "lo",
			"table": 49
		}
	],
	"tables": [
		"[File;Edit;Image;Layer;Folder;Select;Filter;View::noun (Top Menu);Window;Language;Log In;Log Out;Create translation::Click it to get to OSPhoto translation catalog;[Account;Terms of Service;Back;About::\"About a program\" - the orange button at the top;Report a bug;Learn];More;Theme;Use WebGL;[OSPhoto: advanced image editor::The header at the top of the page;Free online editor supporting PSD, AI, PDF, SVG and CDR formats.::Will be at the top of the page;Create a new image or open existing files from your computer. Save your work as PSD (File - Save as PSD) or as JPG / PNG / SVG (File - Export as).::Will be at the top of the page;Suggest new features at our <GitHub> or <Facebook>. Our goal is to create <the most advanced and affordable photo editor>.::Parts between < and > will become links.;Sponsor links open in a new window.;This feature is not available.;Install OSPhoto;Drop any files here]];[Open::verb;Publish online;Save::verb;Save as PSD;Print::Press to print on a printer;Open from URL;Open From Computer;Connect With Google Drive;Export as;Export Layers;Script;Open & Place::Open a document and insert it into a current document;[Close;OK::if you keep it empty, \"OK\" will be used;Reset::if you keep it empty, \"Reset\" will be used];Local Storage;File Info;Preset Manager;[Artboard;Artboards;New Artboard;Artboard from Layers];Automate;Share;[Storage;From Storage;To Storage;Home;This Device;Give VAR0 a direct access to VAR1.::VAR0 will be replaced with OSPhoto, and VAR1 will be replaced with Goolge Drive, Dropbox, etc.]];[Step Forward::In history of changes;Step Backward::In history of changes;Clear::Verb, press to clear the selected area;Fill::Verb, press to fill the selected area;Transform::Transform the image;Rotate;Flip VAR0::VAR0 will be replaced with Horizontally/Vertically;Scale VAR0::VAR0 will be replaced with Horizontally/Vertically;Undo / Redo;Perspective;[Auto-Blend::Auto-Blend layers together;Auto-Align::Auto-Align layers against each other];Fade;Apply Image;Defringe;Variables];Adjustments;[Brightness/Contrast;Levels::Levels adjustment;Curves::Curves adjustment;Exposure;Vibrance;Hue/Saturation;Color Balance;Black & White;Photo Filter;Channel Mixer;Color Lookup;Invert;Posterize;Threshold;Gradient Map;Selective Color;[Auto Tone;Auto Contrast;Auto Color];Replace Color;Match Color];[Cut;Copy;Paste::like \"insert\", not like \"toothpaste\";New;Delete;Enable;Disable;Copy Merged::Copy not from a layer, but from all layers (all merged together);Apply::Apply Mask - \"combine\" it with a layer;Again::Repeat the same aciton one more time;Update::A verb];[Duplicate Layer;New Adjustment Layer;Raster Mask;Vector Mask;Add (Reveal All)::Add a mask;[Add (Hide All)::Add a mask;Reveal Selection;Hide Selection;From Transparency];[Clipping Mask;Quick Mask Mode];[Convert to Smart Object;Smart Object];Rasterize::Convert Text layer/vector layer to pixels;Group Layers::Put selected layers into a new group;Merge Down::Merge a layer with one below it;Merge Up::Merge a layer with one above it;[Merge Layers::Merge selected layers;Flatten Image::Merge all layers in a document into one];New Layer;Enable Raster Mask;Disable Raster Mask;Enable Vector Mask;Disable Vector Mask;Enable Clipping Mask;Disable Clipping Mask;New Folder;Add Raster Mask;Delete Raster Mask;Add Vector Mask;Delete Vector Mask;Link Raster Mask;Unlink Raster Mask;Link Vector Mask;Unlink Vector Mask;Enable Layer Effects;[Disable Layer Effects;Scale Effects];Delete Layer;Layer Opacity Change;Blending Change;Rasterize Layer Style;Layer Order::Name of the step, when reordering layers;[Creating Smart Object;Updating Smart Object;Placing Smart Object;Source (Smart Object);Stack Mode::the mode of combining (stacking) multiple images into one];Name Change;Color Change;Edit Adjustment Layer;Convert to Shape;Enable Filter Mask;Disable Filter Mask;Enable Smart Filters;Disable Smart Filters;Add Filter Mask;Delete Filter Mask;Clear Smart Filters;[[Color Fill;Gradient Fill;Pattern Fill;Content Aware];New Fill Layer;Modify Fill Layer];[Layer Via Copy;Layer Via Cut];Filter Mask;Delete Layer Style;Move Smart Filter;Delete Smart Filter;[Link Layers;Unlink Layers];Arrange::Arrange layers;[Bring to Front;Bring Forward;Send Backward;Send to Back];[This layer is Locked.;Lock Change;Lock::noun - a lock on a layer];Animation];[All::As in Select - All;Deselect;Inverse;Modify;Expand::Expand Selection;Contract;Feather::Feather (blur) a Selection;Move Selection;Color Range;Border::The border of a Selection;Transform Selection;Refine Edge::A tool for improving the edge of a selection;Heal Selection;Magic Cut;Subject:: Select - Subject;Grow:: Select - Grow;Similar:: Select - Similar];[Zoom In;Zoom Out;Guides::Vertical and horizontal lines over the image, to help us be more precise;Rulers;Grid;Snap::When moving objects, they will \"stick\" to other objects, guides, etc.;Snap To;[Document Bounds;All Documents];Pixel Grid;Paths::Elements of vector graphics;Snap to Pixels;[Slices;Slice Options;Clear Slices;Slices from Guides];Show::A verb: to show.;Extras::Visual elements, that are not printed (guides, grid, selections ...);Pattern Preview];[History::History of steps;Layers;Properties;Brush::A brush tool;Character::= a Letter (like a, b, c, ...);Paragraph;Info;Layer Comps::Compositions of layers;Swatches::Gallery of colors;Actions;Histogram::Usually the same in other languages;Navigator;Tool Presets;Glyphs;Notes];[Brush Tool;Clone Tool;Crop Tool;Eraser Tool;Ellipse Select;Eyedropper::A tool to pick color from the image;Gradient Tool;Hand Tool::To move (pan) across the image area;Type Tool;Lasso Select;Magnetic Lasso Select;Move Tool;Magic Wand;Paint Bucket Tool;Polygonal Lasso Select;Rectangle Select;Free Transform;Zoom Tool;Blur Tool;Sharpen Tool;Smudge Tool;Dodge Tool::Make Brighter;Burn Tool::Make Darker;Sponge Tool::Desaturate;Spot Healing Brush Tool;Healing Brush Tool;Patch Tool::Cut from one place and put to another place;Path Select::a tool to select / move paths;Direct Select::a tool to select / move knots of paths;Pen;Free Pen::Draw freely with this pen;Custom Shape;Rectangle;Ellipse;Parametric Shape;Line;Ruler::A ruler tool to measure distances;Quick Selection;Pencil Tool;Perspective Crop;Slice Tool;Slice Select Tool;Color Replacement;Red Eye Tool;Object Selection;Background Eraser;Puppet Warp;Rotate View;Content-Aware Scale;Content-Aware Move Tool;Artboard Tool;Curvature Pen;Magic Eraser;Color Sampler];[Take a picture::Press the button to take a picture;Color Picker;Contour Editor;Canvas Size;Duplicate Into ...;Gradient Editor;Layer Style;New Project;Save for web;Warp;Image Size;[Vectorize Bitmap::Convert raster pixels into vector paths;Reduce Colors::Reduce the number of colors in the image (Edit - Reduce Colors)];[Trim::cut away an empty area around the object;Crop::(verb) Crop the image;Reveal All];Keyboard Shortcuts;Add Guides;[Clear Guides;Guides from Layer;Lock Guides]];[Opacity;Effects;Brightness;[Contrast;Use Legacy];Channel::Color Channel;Exposure;Offset;Gamma correction;Hue;Saturation;Lightness;Colorize;Range;Vibrance;[Size;Interpolation;Nearest Neighbor;Bilinear;Bicubic Sharper];Angle;Roundness;Hardness;Spacing;[Blend Mode;Blend If::Specifies a tonal range for blending];[Sample Size;Sampling Ring];Contour;Style;[Reverse;Relative::When ON, you only write a number, which will be added to the original value;Anchor::To which side the object should be anchored;Dither::Enable dithering];Tolerance;[Contiguous;Anti-alias;Sample All Layers;Resample;Continuous::adapt continuously, while moving;Once::one time];Fill::Noun, the content (filling) of something.;Use global angle;Distance;Spread::Spread the effected area;Noise::add random image noise;Knock out drop shadow::No drop shadow behind the object;Technique;Direction;Depth;Soften;Mode::One of possible modes of the effect;Gradient::from one color to another;Scale::scale the content - 10% or even 200%;Align with layer;Position::Position of the effect;Width;Height;Destination;Type;Foreground;Background;Custom::Color: not foreground or background, but a custom color;Name::Name of something;Create;Format;Keep Aspect Ratio;[Quality;Pages];Duplicate;Move::When you move layers, the Move step will be added to History;Smart Filters;Radius;Amount::Strength of the effect (0 ... 100);Distribution;[Uniform::uniform random distribution;Gaussian];Monochromatic;Cell Size::Mosaic filter creates \"cells\";Pattern;Flow::A brush has the opacity and the flow;Strength;Protect Detail;Fill Type;Texture;Jitter::Add Noise in Outer Glow;Edge::The inner glow is either from the center, or from the Edge;Source;Target;Channels;Mask::A noun, e.g. a vector mask or a raster mask ;Density;Aligned;[Path;Shape;Pixels;Inches;Centimeters;Millimeters;Percent;Current Path];Shapes;Sides;Preferences;[Length;Ratio;Any::Any ratio of a rectangle;Grid Type;Isometric;Grid Gap;Ruler Units];Reduce noise;Colors;Distances;Rate::Liquify filter: Rate of modification;Auto-Select::Move tool option: click the object to select its layer;Find;Define New;[Photo;Screen::computer screen;Mobile::Mobile device;Ads::Advertisement;Print::A noun];[Free::Not Restricted / Not Limited;Fixed Ratio;Fixed Size];Help;[Live Shape::Shape, that can be reconstructed from parameters at any time;Edit Live Shape;Same Radii::all radiuses of a rectangle should be the same];Fuzziness;[Polygon;Star;Spiral;Square;Arrow;Circle;Dot];[Corner Radius;Inner Radius;Simplify];[Sharp;Crisp;Strong;Smooth]];[Color;[None::No Color;Red;Orange;Yellow;Green;Blue;Purple;Gray;White;Transparent;Black;Cyan::A color;Magenta::A color;Neutral::Apply to neutral colors];Total;Absolute;Preserve Luminosity;Preserve Transparency;Profile::Color Profile];[Drop Shadow;Inner Shadow;Outer Glow;Inner Glow;Bevel and Emboss;Color Overlay;Gradient Overlay;Pattern Overlay;Satin;Stroke::Thick line around an object;Blending Options;Select Pixels];[Tip Shape;Tip Dynamics;Scatter::dont put brush exactly, but randomly around the target spot;Color Dynamics;[Size Jitter::change the size randomly;Minimal Diameter;Angle Jitter::change the angle randomly;Roundness Jitter::change the roundness randomly;Minimal Roundness];[Position Jitter;Count::The number of brush tips;Count Jitter];[Foreground/Background Jitter;Hue Jitter;Saturation Jitter;Brightness Jitter];[Select clone source by holding Alt (or K) and clicking on the image.;Mark Foreground with White, Background with Black, and the unknown area with Gray.;Layer is not editable.;Text Layer must be rasterized first;Smart Object must be rasterized first;Select multiple layers;Straighten Layer::Will rotate the layer, so that the horizon is horizontal;Open a document first.;Close the current window first.;Current Tool Only::Tool Presets only for the current tool;Delete Cropped Pixels];[Record::To record actions;New Action Set;New Action];[Stylus Pressure controls Opacity;Stylus Pressure controls Size];[Normal::One of Blend Modes (when empty, English version will be used);Dissolve::One of Blend Modes (when empty, English version will be used);Darken::...;Multiply::...;Color Burn::...;Linear Burn::...;Darker Color::...;Lighten;Screen;Color Dodge;Linear Dodge;Lighter Color;Overlay;Soft Light;Hard Light;Vivid Light;Linear Light;Pin Light;Hard Mix;Difference;Exclusion;Subtract;Divide;Hue;Saturation;Color;Luminosity;Pass Through::Blend Mode only for Folders;Add::Mathematically]];[Leading::Text style - vertical distance between lines;Tracking::Text style - horizontal spacing between characters;Baseline shift::Move the bottom line of the text;[Convert to Point Text;Convert to Paragraph Text]];[All Layers;Current Layer;Selection;Current & Below::Current layers and all layers below it];[Replace::The new thing replaces the old one;Unite;Subtract;Intersect;Exclude;Merge];[[Linear;Radial;Angle;Reflected;Diamond;Shape Burst];[Softer;Precise];[Outer Bevel;Inner Bevel;Emboss;Pillow Emboss;Stroke Emboss;Stroke Width::The thickness of the stroke line (contour)];[Smooth::A verb: to smooth something;Chisel Hard;Chisel Soft;Smoothness];[Up;Down];[Outside;Center;Inside;From Center::Draw an object from the center];[Shadows;Midtones;Highlights];[Desaturate;Saturate];[Small;Medium;Large];[Caps;Corners;Dashes]];[Choose the object under the cursor;Transform controls;Pixel to Pixel::Zoom the image to 100% (1 image pixel = 1 screen pixel);Fit The Area;[Align Left Edges;Center Horizontally;Align Right Edges;Align Top Edges;Center Vertically;Align Bottom Edges;Equal Gaps::Equal spacing between objects]];[Place into::Place the new photo into:;Current Project;New Project;Resolution;Added into the current project.;A new project was created.;Access to the camera was denied.];[Orientation::Vertical or horizontal;Bend::Text warping: bend the text to a wave, etc.;Horizontal Distortion;Vertical Distortion;[Horizontal;Vertical;Horizontally;Vertically];[None::No Warp;Arc;Arc Lower;Arc Upper;Arch;Bulge;Shell Lower;Shell Upper;Flag;Wave;Fish;Rise;Fish Eye;Inflate;Squeeze;Twist;Custom];[Font;is not available;Will be rendered using;There is unsaved work in::File name will be added after this;Do you really want to close it?];[Swap Colors;Default: White and Black]];[loaded::File was loaded;added::Font was added;Move Guide;Delete Guide;Add Guide;Loading;Load VAR0::Keep VAR0 in a phrase, it will be replaced with a Noun when used];[Filter Gallery;[[Liquify::A filter;[Smudge::Draw over image to spread colors along your stroke;Reconstruct::Recover to original state;Smoothen::Make the effect more smooth;Twirl::Rotate in a spiral;Shrink::Make smaller;Blow::Make bigger;Push Left::ush colors to the left along the stroke;Freeze;Unfreeze]];[Lens Correction]];Blur::A noun;[Average::Average filter - fills the image with an average color;Blur:: A verb;Blur More;Box Blur;Gaussian Blur;Lens Blur;Motion Blur;Radial Blur;Shape Blur;Smart Blur;Surface Blur;Blur Gallery;[Field Blur;Iris Blur;Tilt-Shift;Path Blur;Spin Blur]];Distort;[Displace::Filter: move parts of image according to the brightness from another image;Pinch::Blow or shring around the center;Polar Coordinates;Ripple::Add tiny waves to the image;Shear;Spherize;Wave;ZigZag;Kaleidoscope];Noise::Filetr => Noise;[Add Noise;Despeckle;Dust & Scratches;Median;Reduce Noise];Pixelate;[Color Halftone;Crystallize;Facet;Fragment;Mezzotint;Mosaic;Pointillize];Render;[Clouds;Difference Clouds;Lens Flare;Flame;Fibers];Sharpen;[Sharpen;Sharpen Edges;Sharpen More;Smart Sharpen;Unsharp Mask];Stylize;[Diffuse;Emboss;Extrude;Find Edges;Oil Paint;Solarize;Trace Contour;Wind];Other;[Custom::A Custom kernel of the convolution;High Pass;Maximum;Minimum;Offset::Filter: shift the image horizontally and vertically;Repeat::Filter: Repeat the image many times;Color to Alpha::this filter makes a specific color transparent;Particles;Normal Map];[Undefined Area;Set to Transparent;Repeat Edge Pixels;Wrap Around;Last Filter;Preview];[Artistic;Brush Strokes;Sketch];[Colored Pencil::Following phrases are Filters in the Filter Gallery. Keep them empty to keep the English version in OSPhoto.;Cutout;Dry Brush;Film Grain;Fresco;Neon Glow;Paint Daubs;Palette Knife;Plastic Wrap;Poster Edges;Rough Pastels;Smudge Stick;Sponge;Underpainting;Watercolor;Accented Edges;Angled Strokes;Crosshatch;Dark Strokes;Ink Outlines;Spatter;Sprayed Strokes;Sumi-e;Diffuse Glow;Glass;Ocean Ripple;Bas Relief;Chalk & Charcoal;Charcoal;Chrome;Conté Crayon;Graphic Pen;Halftone Pattern;Note Paper;Photocopy;Plaster;Reticulation;Stamp;Torn Edges;Water Paper;Glowing Edges;Craquelure;Grain;Mosaic Tiles;Patchwork;Stained Glass;Texturizer::The last filter in the Filter Gallery.];[Edge Width;Edge Brightness;Sharpness;Spray Radius;Light/Dark Balance;Darkness;Distortion;Relief;Thickness;Stroke Pressure;Paper Brightness;Brush Size;Brush Detail;Highlight Area;Intensity;Glow Brightness;Stroke Size;Stroke Detail;Softness;Edge Thickness;Edge Intensity;Edge Simplicity;Edge Fidelity;Posterization;Definition;Texture Coverage;Shadow Intensity;Balance;Direction Balance;Image Balance;Black Intensity;White Intensity;Dark Intensity;Light Intensity;Stroke Width;Stroke Length;Graininess;Glow Amount;Clear Amount;Charcoal Area;Chalk Area;Foreground Level;Background Level;Fiber Length;Crack Spacing;Crack Depth;Crack Brightness;Tile Size;Grout Width;Lighten Grout;Square Size;Ripple Size;Ripple Magnitude;Number of Levels;Glow Size;Glow Color;Detail;Brush Type;Grain Type;Light];[Blocks;Canvas;Frosted;Tiny Lens;Bricks;Burlap;Sandstone];[Simple;Light Rough;Dark Rough;Wide Sharp;Wide Blurry;Sparkle];[Regular;Soft;Sprinkles;Clumped;Contrasty;Enlarged;Stippled;Speckle];[Right Diagonal;Left Diagonal];[Bottom;Bottom Left;Left;Top Left;Top;Top Right;Right;Bottom Right]];[Templates;[Font Filter;Keywords;Randomize];[With Symbols;With Photo];[Thumbnails;List]]"
	]
}





var CAMS = {
"canon:canon eos 100d" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos rebel sl1" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos kiss x7" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos 200d" : [
	[7377,-742,-998,-4235,11981,2549,-673,1918,5538],
	1,1000000000,0
],
"canon:canon eos rebel sl2" : [
	[7377,-742,-998,-4235,11981,2549,-673,1918,5538],
	1,1000000000,0
],
"canon:canon eos kiss x9" : [
	[7377,-742,-998,-4235,11981,2549,-673,1918,5538],
	1,1000000000,0
],
"canon:canon eos 300d digital" : [
	[8197,-2000,-1118,-6714,14335,2592,-2536,3178,8266],
	1,126,4000
],
"canon:canon eos digital rebel" : [
	[8197,-2000,-1118,-6714,14335,2592,-2536,3178,8266],
	1,126,4000
],
"canon:canon eos kiss digital" : [
	[8197,-2000,-1118,-6714,14335,2592,-2536,3178,8266],
	1,126,4000
],
"canon:canon eos d30" : [
	[9805,-2689,-1312,-5803,13064,3068,-2438,3075,8775],
	1,126,4095
],
"canon:canon eos d60" : [
	[6188,-1341,-890,-7168,14489,2937,-2640,3228,8483],
	1,127,4000
],
"canon:canon eos 10d" : [
	[8197,-2000,-1118,-6714,14335,2592,-2536,3178,8266],
	1,130,4000
],
"canon:canon eos 20d" : [
	[6599,-537,-891,-8071,15783,2424,-1983,2234,7462],
	1,126,4095
],
"canon:canon eos 30d" : [
	[6257,-303,-1000,-7880,15621,2396,-1714,1904,7046],
	1,127,3398
],
"canon:canon eos 350d digital" : [
	[6018,-617,-965,-8645,15881,2975,-1530,1719,7642],
	1,255,4095
],
"canon:canon eos digital rebel xt" : [
	[6018,-617,-965,-8645,15881,2975,-1530,1719,7642],
	1,255,4095
],
"canon:canon eos kiss digital n" : [
	[6018,-617,-965,-8645,15881,2975,-1530,1719,7642],
	1,255,4095
],
"canon:canon eos 350d" : [
	[6018,-617,-965,-8645,15881,2975,-1530,1719,7642],
	1,255,4095
],
"canon:canon eos 350d digital" : [
	[6018,-617,-965,-8645,15881,2975,-1530,1719,7642],
	1,255,4095
],
"canon:canon eos 40d" : [
	[6071,-747,-856,-7653,15365,2441,-2025,2553,7315],
	1,1021,13600
],
"canon:canon eos 450d" : [
	[5784,-262,-821,-7539,15064,2672,-1982,2681,7427],
	1,1000000000,0
],
"canon:canon eos digital rebel xsi" : [
	[5784,-262,-821,-7539,15064,2672,-1982,2681,7427],
	1,1000000000,0
],
"canon:canon eos kiss digital x2" : [
	[5784,-262,-821,-7539,15064,2672,-1982,2681,7427],
	1,1000000000,0
],
"canon:canon eos kiss x2" : [
	[5784,-262,-821,-7539,15064,2672,-1982,2681,7427],
	1,1000000000,0
],
"canon:canon eos 50d" : [
	[4920,616,-593,-6493,13964,2784,-1774,3178,7005],
	3,1000000000,0
],
"canon:canon eos 60d" : [
	[6719,-994,-925,-4408,12426,2211,-887,2129,6051],
	3,1000000000,0
],
"canon:canon eos 70d" : [
	[7034,-804,-1014,-4420,12564,2058,-851,1994,5758],
	1,1000000000,0
],
"canon:canon eos 80d" : [
	[7457,-671,-937,-4849,12495,2643,-1213,2354,5492],
	1,1000000000,0
],
"canon:canon eos 700d" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos rebel t5i" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos kiss x7i" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos 750d" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos rebel t6i" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos kiss x8i" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos 800d" : [
	[6970,-512,-968,-4425,12161,2553,-739,1982,5601],
	1,1000000000,0
],
"canon:canon eos rebel t7i" : [
	[6970,-512,-968,-4425,12161,2553,-739,1982,5601],
	1,1000000000,0
],
"canon:canon eos rebel t7i" : [
	[6970,-512,-968,-4425,12161,2553,-739,1982,5601],
	1,1000000000,0
],
"canon:canon eos kiss x9i" : [
	[6970,-512,-968,-4425,12161,2553,-739,1982,5601],
	1,1000000000,0
],
"canon:canon eos 760d" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos rebel t6s" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos 8000d" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos 77d" : [
	[7377,-742,-998,-4235,11981,2549,-673,1918,5538],
	1,1000000000,0
],
"canon:canon eos 9000d" : [
	[7377,-742,-998,-4235,11981,2549,-673,1918,5538],
	1,1000000000,0
],
"canon:canon eos 500d" : [
	[4763,712,-646,-6821,14399,2640,-1921,3276,6561],
	1,1000000000,0
],
"canon:canon eos rebel t1i" : [
	[4763,712,-646,-6821,14399,2640,-1921,3276,6561],
	1,1000000000,0
],
"canon:canon eos kiss x3" : [
	[4763,712,-646,-6821,14399,2640,-1921,3276,6561],
	1,1000000000,0
],
"canon:canon eos 550d" : [
	[6941,-1164,-857,-3825,11597,2534,-416,1540,6039],
	0,1000000000,0
],
"canon:canon eos rebel t2i" : [
	[6941,-1164,-857,-3825,11597,2534,-416,1540,6039],
	0,1000000000,0
],
"canon:canon eos kiss x4" : [
	[6941,-1164,-857,-3825,11597,2534,-416,1540,6039],
	0,1000000000,0
],
"canon:canon eos 600d" : [
	[6461,-907,-882,-4300,12184,2378,-819,1944,5931],
	3,1000000000,0
],
"canon:canon eos rebel t3i" : [
	[6461,-907,-882,-4300,12184,2378,-819,1944,5931],
	3,1000000000,0
],
"canon:canon eos kiss x5" : [
	[6461,-907,-882,-4300,12184,2378,-819,1944,5931],
	3,1000000000,0
],
"canon:canon eos 650d" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos rebel t4i" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos kiss x6i" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos 5d" : [
	[6347,-479,-972,-8297,15954,2480,-1968,2131,7649],
	1,127,3692
],
"canon:canon eos 5d mark ii" : [
	[4716,603,-830,-7798,15474,2480,-1496,1937,6651],
	3,1000000000,0
],
"canon:canon eos 5d mark iii" : [
	[6722,-635,-963,-4287,12460,2028,-908,2162,5668],
	1,1000000000,0
],
"canon:canon eos 5d mark iv" : [
	[6446,-366,-864,-4436,12204,2513,-952,2496,6348],
	1,1000000000,0
],
"canon:canon eos 5ds" : [
	[6250,-711,-808,-5153,12794,2636,-1249,2198,5610],
	1,1000000000,0
],
"canon:canon eos 5ds r" : [
	[6250,-711,-808,-5153,12794,2636,-1249,2198,5610],
	1,1000000000,0
],
"canon:canon eos 6d" : [
	[7034,-804,-1014,-4420,12564,2058,-851,1994,5758],
	1,1000000000,0
],
"canon:canon eos 6d mark ii" : [
	[6875,-970,-932,-4691,12459,2501,-874,1953,5809],
	1,1000000000,0
],
"canon:canon eos 7d" : [
	[6844,-996,-856,-3876,11761,2396,-593,1772,6198],
	3,1000000000,0
],
"canon:canon eos 7d mark ii" : [
	[7268,-1082,-969,-4186,11839,2663,-825,2029,5839],
	1,1000000000,0
],
"canon:canon eos 1000d" : [
	[6771,-1139,-977,-7818,15123,2928,-1244,1437,7533],
	1,1000000000,0
],
"canon:canon eos digital rebel xs" : [
	[6771,-1139,-977,-7818,15123,2928,-1244,1437,7533],
	1,1000000000,0
],
"canon:canon eos kiss digital f" : [
	[6771,-1139,-977,-7818,15123,2928,-1244,1437,7533],
	1,1000000000,0
],
"canon:canon eos kiss f" : [
	[6771,-1139,-977,-7818,15123,2928,-1244,1437,7533],
	1,1000000000,0
],
"canon:canon eos 1100d" : [
	[6444,-904,-893,-4563,12308,2535,-903,2016,6728],
	1,1000000000,0
],
"canon:canon eos rebel t3" : [
	[6444,-904,-893,-4563,12308,2535,-903,2016,6728],
	1,1000000000,0
],
"canon:canon eos kiss x50" : [
	[6444,-904,-893,-4563,12308,2535,-903,2016,6728],
	1,1000000000,0
],
"canon:canon eos 1200d" : [
	[6461,-907,-882,-4300,12184,2378,-819,1944,5931],
	3,1000000000,0
],
"canon:canon eos rebel t5" : [
	[6461,-907,-882,-4300,12184,2378,-819,1944,5931],
	3,1000000000,0
],
"canon:canon eos kiss x70" : [
	[6461,-907,-882,-4300,12184,2378,-819,1944,5931],
	3,1000000000,0
],
"canon:canon eos 1300d" : [
	[6939,-1016,-866,-4428,12473,2177,-1175,2178,6162],
	3,1000000000,0
],
"canon:canon eos rebel t6" : [
	[6939,-1016,-866,-4428,12473,2177,-1175,2178,6162],
	3,1000000000,0
],
"canon:canon eos kiss x80" : [
	[6939,-1016,-866,-4428,12473,2177,-1175,2178,6162],
	3,1000000000,0
],
"canon:canon eos 2000d" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	3,1000000000,0
],
"canon:canon eos rebel t7" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	3,1000000000,0
],
"canon:canon eos 1500d" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	3,1000000000,0
],
"canon:canon eos kiss x90" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	3,1000000000,0
],
"canon:canon eos 4000d" : [
	[6939,-1016,-866,-4428,12473,2177,-1175,2178,6162],
	3,1000000000,0
],
"canon:canon eos rebel t100" : [
	[6939,-1016,-866,-4428,12473,2177,-1175,2178,6162],
	3,1000000000,0
],
"canon:canon eos 3000d" : [
	[6939,-1016,-866,-4428,12473,2177,-1175,2178,6162],
	3,1000000000,0
],
"canon:canon eos 400d digital" : [
	[7054,-1501,-990,-8156,15544,2812,-1278,1414,7796],
	1,255,3726
],
"canon:canon eos digital rebel xti" : [
	[7054,-1501,-990,-8156,15544,2812,-1278,1414,7796],
	1,255,3726
],
"canon:canon eos kiss digital x" : [
	[7054,-1501,-990,-8156,15544,2812,-1278,1414,7796],
	1,255,3726
],
"canon:canon eos m" : [
	[6602,-841,-939,-4472,12458,2247,-975,2039,6148],
	1,1000000000,0
],
"canon:canon eos m2" : [
	[6400,-480,-888,-5294,13416,2047,-1296,2203,6137],
	1,1000000000,0
],
"canon:canon eos m3" : [
	[6362,-823,-847,-4426,12109,2616,-743,1857,5635],
	1,1000000000,0
],
"canon:canon eos m5" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	1,1000000000,0
],
"canon:canon eos m6" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	1,1000000000,0
],
"canon:canon eos m10" : [
	[6400,-480,-888,-5294,13416,2047,-1296,2203,6137],
	1,1000000000,0
],
"canon:canon eos m100" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	1,1000000000,0
],
"canon:canon eos-1d" : [
	[6806,-179,-1020,-8097,16415,1687,-3267,4236,7690],
	2,0,3588
],
"canon:canon eos-1ds" : [
	[3925,4060,-1739,-8973,16552,2545,-3287,3945,8243],
	2,0,3625
],
"canon:eos d2000c" : [
	[24542,-10860,-3401,-1490,11370,-297,2858,-605,3225],
	2,96,4095
],
"canon:canon eos-1d mark ii" : [
	[6264,-582,-724,-8312,15948,2504,-1744,1919,8664],
	1,127,3700
],
"canon:canon eos-1d mark ii n" : [
	[6240,-466,-822,-8180,15825,2500,-1801,1938,8042],
	1,127,3700
],
"canon:canon eos-1d mark iii" : [
	[6291,-540,-976,-8350,16145,2311,-1714,1858,7326],
	1,1023,15100
],
"canon:canon eos-1d mark iv" : [
	[6014,-220,-795,-4109,12014,2361,-561,1824,5787],
	3,1000000000,0
],
"canon:canon eos-1ds mark ii" : [
	[6517,-602,-867,-8180,15926,2378,-1618,1771,7633],
	3,126,4060
],
"canon:canon eos-1ds mark iii" : [
	[5859,-211,-930,-8255,16017,2353,-1732,1887,7448],
	1,1000000000,0
],
"canon:canon eos-1d x" : [
	[6847,-614,-1014,-4669,12737,2139,-1197,2488,6846],
	1,1000000000,0
],
"canon:canon eos-1d x mark ii" : [
	[7596,-978,-967,-4808,12571,2503,-1398,2567,5752],
	1,1000000000,0
],
"canon:canon powershot pro1" : [
	[10062,-3522,-999,-7643,15117,2730,-765,817,7323],
	1,129,4095
],
"canon:canon powershot g2" : [
	[9087,-2693,-1049,-6715,14382,2537,-2291,2819,7790],
	1,0,1023
],
"canon:canon powershot g3" : [
	[9212,-2781,-1073,-6573,14189,2605,-2300,2844,7664],
	1,0,4095
],
"canon:canon powershot g3 x" : [
	[9701,-3857,-921,-3149,11537,1817,-786,1817,5147],
	1,1000000000,0
],
"canon:canon powershot g5" : [
	[9757,-2872,-933,-5972,13861,2301,-1622,2328,7212],
	1,0,4095
],
"canon:canon powershot g5 x" : [
	[9602,-3823,-937,-2984,11495,1675,-407,1415,5049],
	1,1000000000,0
],
"canon:canon powershot g6" : [
	[9877,-3775,-871,-7613,14807,3072,-1448,1305,7485],
	1,128,4095
],
"canon:canon powershot g7 x" : [
	[9602,-3823,-937,-2984,11495,1675,-407,1415,5049],
	1,1000000000,0
],
"canon:canon powershot g7 x mark ii" : [
	[9602,-3823,-937,-2984,11495,1675,-407,1415,5049],
	1,1000000000,0
],
"canon:canon powershot g1 x" : [
	[7378,-1255,-1043,-4088,12251,2048,-876,1946,5805],
	1,1000000000,0
],
"canon:canon powershot g1 x mark ii" : [
	[7378,-1255,-1043,-4088,12251,2048,-876,1946,5805],
	1,1000000000,0
],
"canon:canon powershot g1 x mark iii" : [
	[8532,-701,-1167,-4095,11879,2508,-797,2424,7010],
	1,1000000000,0
],
"canon:canon powershot g12" : [
	[13244,-5501,-1248,-1508,9858,1935,-270,1083,4366],
	1,1000000000,0
],
"canon:canon powershot g11" : [
	[12177,-4817,-1069,-1612,9864,2049,-98,850,4471],
	1,1000000000,0
],
"canon:canon powershot g10" : [
	[11093,-3906,-1028,-5047,12492,2879,-1003,1750,5561],
	3,1000000000,0
],
"canon:canon powershot g9" : [
	[7368,-2141,-598,-5621,13254,2625,-1418,1696,5743],
	1,125,4095
],
"canon:canon powershot g9 x" : [
	[9602,-3823,-937,-2984,11495,1675,-407,1415,5049],
	1,1000000000,0
],
"canon:canon powershot g9 x mark ii" : [
	[10056,-4131,-944,-2576,11143,1625,-238,1294,5179],
	1,1000000000,0
],
"canon:canon powershot g15" : [
	[7474,-2301,-567,-4056,11456,2975,-222,716,4181],
	3,1000000000,0
],
"canon:canon powershot g16" : [
	[8020,-2687,-682,-3704,11879,2052,-965,1921,5556],
	1,1000000000,0
],
"canon:canon powershot sx1 is" : [
	[6578,-259,-502,-5974,13030,3309,-308,1058,4970],
	1,1000000000,0
],
"canon:canon powershot s30" : [
	[10566,-3652,-1129,-6552,14662,2006,-2197,2581,7670],
	1,31,1023
],
"canon:canon powershot s40" : [
	[8510,-2487,-940,-6869,14231,2900,-2318,2829,9013],
	1,0,1023
],
"canon:canon powershot s45" : [
	[8163,-2333,-955,-6682,14174,2751,-2077,2597,8041],
	1,129,4095
],
"canon:canon powershot s50" : [
	[8882,-2571,-863,-6348,14234,2288,-1516,2172,6569],
	1,129,4095
],
"canon:canon powershot s60" : [
	[8795,-2482,-797,-7804,15403,2573,-1422,1996,7082],
	1,129,4095
],
"canon:canon powershot s70" : [
	[9976,-3810,-832,-7115,14463,2906,-901,989,7889],
	1,129,4095
],
"canon:canon powershot s90" : [
	[12374,-5016,-1049,-1677,9902,2078,-83,852,4683],
	1,1000000000,0
],
"canon:canon powershot s95" : [
	[13440,-5896,-1279,-1236,9598,1931,-180,1001,4651],
	1,1000000000,0
],
"canon:canon powershot s100" : [
	[7968,-2565,-636,-2873,10697,2513,180,667,4211],
	3,1000000000,0
],
"canon:canon powershot s110" : [
	[8039,-2643,-654,-3783,11230,2930,-206,690,4194],
	3,1000000000,0
],
"canon:canon powershot s120" : [
	[6961,-1685,-695,-4625,12945,1836,-1114,2152,5518],
	1,1000000000,0
],
"canon:canon powershot sx50 hs" : [
	[12432,-4753,-1247,-2110,10691,1629,-412,1623,4926],
	1,1000000000,0
],
"canon:canon powershot sx60 hs" : [
	[13161,-5451,-1344,-1989,10654,1531,-47,1271,4955],
	1,1000000000,0
],
"nikon corporation:nikon d100" : [
	[5902,-933,-782,-8983,16719,2354,-1402,1455,6464],
	2,0,4095
],
"nikon corporation:nikon d100" : [
	[5902,-933,-782,-8983,16719,2354,-1402,1455,6464],
	2,0,4095
],
"nikon corporation:nikon d1" : [
	[16772,-4726,-2141,-7611,15713,1972,-2846,3494,9521],
	0,0,4095
],
"nikon corporation:nikon d1h" : [
	[7577,-2166,-926,-7454,15592,1934,-2377,2808,8606],
	0,0,4095
],
"nikon corporation:nikon d1h" : [
	[7577,-2166,-926,-7454,15592,1934,-2377,2808,8606],
	0,0,4095
],
"nikon corporation:nikon d1x" : [
	[7702,-2245,-975,-9114,17242,1875,-2679,3055,8521],
	0,0,4095
],
"nikon corporation:nikon d1x" : [
	[7702,-2245,-975,-9114,17242,1875,-2679,3055,8521],
	0,0,4095
],
"nikon corporation:nikon d200" : [
	[8367,-2248,-763,-8758,16447,2422,-1527,1550,8053],
	2,0,3880
],
"nikon corporation:nikon d200" : [
	[8367,-2248,-763,-8758,16447,2422,-1527,1550,8053],
	2,0,3880
],
"nikon corporation:nikon d2h" : [
	[5710,-901,-615,-8594,16617,2024,-2975,4120,6830],
	3,0,3880
],
"nikon corporation:nikon d2h" : [
	[5710,-901,-615,-8594,16617,2024,-2975,4120,6830],
	3,0,3880
],
"nikon corporation:nikon d2hs" : [
	[5710,-901,-615,-8594,16617,2024,-2975,4120,6830],
	3,0,3880
],
"nikon corporation:nikon d2hs" : [
	[5710,-901,-615,-8594,16617,2024,-2975,4120,6830],
	3,0,3880
],
"nikon corporation:nikon d2x" : [
	[10231,-2769,-1255,-8301,15900,2552,-797,680,7148],
	1,0,3880
],
"nikon corporation:nikon d2x" : [
	[10231,-2769,-1255,-8301,15900,2552,-797,680,7148],
	1,0,3880
],
"nikon corporation:nikon d2xs" : [
	[10231,-2769,-1255,-8301,15900,2552,-797,680,7148],
	1,0,3880
],
"nikon corporation:nikon d2xs" : [
	[10231,-2769,-1255,-8301,15900,2552,-797,680,7148],
	1,0,3880
],
"nikon corporation:nikon d3" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,15892
],
"nikon corporation:nikon d3" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,15892
],
"nikon corporation:nikon d3" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,3972
],
"nikon corporation:nikon d3" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,3972
],
"nikon corporation:nikon d3s" : [
	[8828,-2406,-694,-4874,12603,2541,-660,1509,7587],
	1,0,15520
],
"nikon corporation:nikon d3s" : [
	[8828,-2406,-694,-4874,12603,2541,-660,1509,7587],
	1,0,15520
],
"nikon corporation:nikon d3s" : [
	[8828,-2406,-694,-4874,12603,2541,-660,1509,7587],
	1,0,3880
],
"nikon corporation:nikon d3s" : [
	[8828,-2406,-694,-4874,12603,2541,-660,1509,7587],
	1,0,3880
],
"nikon corporation:nikon d3x" : [
	[7171,-1986,-648,-8085,15555,2718,-2170,2512,7457],
	1,0,15892
],
"nikon corporation:nikon d3x" : [
	[7171,-1986,-648,-8085,15555,2718,-2170,2512,7457],
	1,0,15892
],
"nikon corporation:nikon d3x" : [
	[7171,-1986,-648,-8085,15555,2718,-2170,2512,7457],
	1,0,3972
],
"nikon corporation:nikon d3x" : [
	[7171,-1986,-648,-8085,15555,2718,-2170,2512,7457],
	1,0,3972
],
"nikon corporation:nikon d300" : [
	[9030,-1992,-715,-8465,16302,2255,-2689,3217,8069],
	1,0,15236
],
"nikon corporation:nikon d300" : [
	[9030,-1992,-715,-8465,16302,2255,-2689,3217,8069],
	1,0,15236
],
"nikon corporation:nikon d300" : [
	[9030,-1992,-715,-8465,16302,2255,-2689,3217,8069],
	1,0,3808
],
"nikon corporation:nikon d300" : [
	[9030,-1992,-715,-8465,16302,2255,-2689,3217,8069],
	1,0,3808
],
"nikon corporation:nikon d300s" : [
	[9030,-1992,-716,-8465,16302,2256,-2689,3217,8069],
	1,0,15236
],
"nikon corporation:nikon d300s" : [
	[9030,-1992,-716,-8465,16302,2256,-2689,3217,8069],
	1,0,15236
],
"nikon corporation:nikon d300s" : [
	[9030,-1992,-716,-8465,16302,2256,-2689,3217,8069],
	1,0,3808
],
"nikon corporation:nikon d300s" : [
	[9030,-1992,-716,-8465,16302,2256,-2689,3217,8069],
	1,0,3808
],
"nikon corporation:nikon d3000" : [
	[8736,-2458,-935,-9075,16894,2251,-1354,1242,8263],
	3,0,3880
],
"nikon corporation:nikon d3200" : [
	[7013,-1408,-635,-5268,12902,2640,-1470,2801,7379],
	1,0,3880
],
"nikon corporation:nikon d3300" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,150,3880
],
"nikon corporation:nikon d3300" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,150,3880
],
"nikon corporation:nikon d3400" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,150,3880
],
"nikon corporation:nikon d3500" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,150,3972
],
"nikon corporation:nikon d4" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,15520
],
"nikon corporation:nikon d4" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,15520
],
"nikon corporation:nikon d4" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,3880
],
"nikon corporation:nikon d4" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,3880
],
"nikon corporation:nikon d5" : [
	[9200,-3522,-992,-5755,13803,2117,-753,1486,6338],
	1,400,15520
],
"nikon corporation:nikon d5" : [
	[9200,-3522,-992,-5755,13803,2117,-753,1486,6338],
	1,400,15520
],
"nikon corporation:nikon d5" : [
	[9200,-3522,-992,-5755,13803,2117,-753,1486,6338],
	1,100,3880
],
"nikon corporation:nikon d5" : [
	[9200,-3522,-992,-5755,13803,2117,-753,1486,6338],
	1,100,3880
],
"nikon corporation:nikon d6" : [
	[9028,-3423,-1035,-6321,14265,2217,-1013,1683,6928],
	1,1008,15520
],
"nikon corporation:nikon d6" : [
	[9028,-3423,-1035,-6321,14265,2217,-1013,1683,6928],
	1,1008,15520
],
"nikon corporation:nikon d6" : [
	[9028,-3423,-1035,-6321,14265,2217,-1013,1683,6928],
	1,252,3880
],
"nikon corporation:nikon d6" : [
	[9028,-3423,-1035,-6321,14265,2217,-1013,1683,6928],
	1,252,3880
],
"nikon corporation:nikon z 5" : [
	[8695,-2558,-648,-5015,12711,2575,-1279,2215,7514],
	1,1008,15520
],
"nikon corporation:nikon z 5" : [
	[8695,-2558,-648,-5015,12711,2575,-1279,2215,7514],
	1,251,3880
],
"nikon corporation:nikon z 6" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,1008,15520
],
"nikon corporation:nikon z 6" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,1008,15520
],
"nikon corporation:nikon z 6" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,251,3880
],
"nikon corporation:nikon z 6" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,251,3880
],
"nikon corporation:nikon z 6_2" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,1008,15520
],
"nikon corporation:nikon z 6_2" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,1008,15520
],
"nikon corporation:nikon z 6_2" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,251,3880
],
"nikon corporation:nikon z 6_2" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,251,3880
],
"nikon corporation:nikon z 7" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,1008,15520
],
"nikon corporation:nikon z 7" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,1008,15520
],
"nikon corporation:nikon z 7" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,252,3880
],
"nikon corporation:nikon z 7" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,252,3880
],
"nikon corporation:nikon z 7_2" : [
	[13705,-6004,-1400,-5464,13568,2062,-940,1706,7618],
	1,1008,15520
],
"nikon corporation:nikon z 7_2" : [
	[13705,-6004,-1400,-5464,13568,2062,-940,1706,7618],
	1,1008,15520
],
"nikon corporation:nikon z 7_2" : [
	[13705,-6004,-1400,-5464,13568,2062,-940,1706,7618],
	1,251,3880
],
"nikon corporation:nikon z 7_2" : [
	[13705,-6004,-1400,-5464,13568,2062,-940,1706,7618],
	1,251,3880
],
"nikon corporation:nikon z 8" : [
	[11423,-4564,-1123,-4816,12895,2119,-210,1061,7282],
	1,1008,15892
],
"nikon corporation:nikon z 9" : [
	[13389,-6049,-1441,-4544,12757,1969,229,498,7390],
	1,1008,15892
],
"nikon corporation:nikon z f" : [
	[11607,-4491,-977,-4522,12460,2304,-458,1519,7616],
	1,1008,15892
],
"nikon corporation:nikon z 30" : [
	[10339,-3822,-890,-4183,12023,2436,-671,1638,7049],
	1,251,3972
],
"nikon corporation:nikon z 30" : [
	[10339,-3822,-890,-4183,12023,2436,-671,1638,7049],
	1,1008,15892
],
"nikon corporation:nikon z 50" : [
	[11640,-4829,-1079,-5107,13006,2325,-972,1711,7380],
	1,251,3880
],
"nikon corporation:nikon z 50" : [
	[11640,-4829,-1079,-5107,13006,2325,-972,1711,7380],
	1,1008,15520
],
"nikon corporation:nikon z fc" : [
	[11640,-4829,-1079,-5107,13006,2325,-972,1711,7380],
	1,1008,15892
],
"nikon corporation:nikon z fc" : [
	[11640,-4829,-1079,-5107,13006,2325,-972,1711,7380],
	1,251,3972
],
"nikon corporation:nikon df" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,15520
],
"nikon corporation:nikon df" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,15520
],
"nikon corporation:nikon df" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,3880
],
"nikon corporation:nikon df" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,0,3880
],
"nikon corporation:nikon d5100" : [
	[8198,-2239,-724,-4871,12389,2798,-1043,2050,7181],
	1,0,15892
],
"nikon corporation:nikon d5100" : [
	[8198,-2239,-724,-4871,12389,2798,-1043,2050,7181],
	1,0,15892
],
"nikon corporation:nikon d3100" : [
	[7911,-2167,-813,-5327,13150,2408,-1288,2483,7968],
	3,0,3880
],
"nikon corporation:nikon d40" : [
	[6992,-1668,-806,-8138,15748,2543,-874,850,7897],
	0,0,3880
],
"nikon corporation:nikon d40" : [
	[6992,-1668,-806,-8138,15748,2543,-874,850,7897],
	0,0,3880
],
"nikon corporation:nikon d40x" : [
	[8819,-2543,-911,-9025,16928,2151,-1329,1213,8449],
	3,0,3880
],
"nikon corporation:nikon d40x" : [
	[8819,-2543,-911,-9025,16928,2151,-1329,1213,8449],
	3,0,3880
],
"nikon corporation:nikon d50" : [
	[7732,-2422,-789,-8238,15884,2498,-859,783,7330],
	0,0,4095
],
"nikon corporation:nikon d500" : [
	[8813,-3210,-1036,-4703,12868,2021,-1054,1940,6129],
	1,400,15520
],
"nikon corporation:nikon d500" : [
	[8813,-3210,-1036,-4703,12868,2021,-1054,1940,6129],
	1,400,15520
],
"nikon corporation:nikon d500" : [
	[8813,-3210,-1036,-4703,12868,2021,-1054,1940,6129],
	1,100,3880
],
"nikon corporation:nikon d500" : [
	[8813,-3210,-1036,-4703,12868,2021,-1054,1940,6129],
	1,100,3880
],
"nikon corporation:nikon d5000" : [
	[7309,-1403,-519,-8474,16008,2622,-2433,2826,8064],
	3,0,3767
],
"nikon corporation:nikon d5000" : [
	[7309,-1403,-519,-8474,16008,2622,-2433,2826,8064],
	3,0,3767
],
"nikon corporation:nikon d5200" : [
	[8322,-3112,-1047,-6367,14342,2179,-988,1638,6394],
	1,0,15892
],
"nikon corporation:nikon d5300" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,150,3972
],
"nikon corporation:nikon d5300" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,150,3972
],
"nikon corporation:nikon d5300" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,600,15892
],
"nikon corporation:nikon d5300" : [
	[6988,-1384,-714,-5631,13410,2447,-1485,2204,7318],
	1,600,15892
],
"nikon corporation:nikon d5500" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,150,3972
],
"nikon corporation:nikon d5500" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,150,3972
],
"nikon corporation:nikon d5500" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,600,15892
],
"nikon corporation:nikon d5500" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,600,15892
],
"nikon corporation:nikon d5600" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,150,3972
],
"nikon corporation:nikon d5600" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,150,3972
],
"nikon corporation:nikon d5600" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,600,15892
],
"nikon corporation:nikon d5600" : [
	[8821,-2938,-785,-4178,12142,2287,-824,1651,6860],
	1,600,15892
],
"nikon corporation:nikon d60" : [
	[8736,-2458,-935,-9075,16894,2251,-1354,1242,8263],
	3,0,3880
],
"nikon corporation:nikon d60" : [
	[8736,-2458,-935,-9075,16894,2251,-1354,1242,8263],
	3,0,3880
],
"nikon corporation:nikon d600" : [
	[8178,-2245,-609,-4857,12394,2776,-1207,2086,7298],
	1,0,15520
],
"nikon corporation:nikon d600" : [
	[8178,-2245,-609,-4857,12394,2776,-1207,2086,7298],
	1,0,3880
],
"nikon corporation:nikon d610" : [
	[8178,-2245,-609,-4857,12394,2776,-1207,2086,7298],
	1,0,15520
],
"nikon corporation:nikon d610" : [
	[8178,-2245,-609,-4857,12394,2776,-1207,2086,7298],
	1,0,3880
],
"nikon corporation:nikon d70" : [
	[7732,-2422,-789,-8238,15884,2498,-859,783,7330],
	0,0,4095
],
"nikon corporation:nikon d700" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,3972
],
"nikon corporation:nikon d700" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,3972
],
"nikon corporation:nikon d700" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,15892
],
"nikon corporation:nikon d700" : [
	[8139,-2171,-663,-8747,16541,2295,-1925,2008,8093],
	1,0,15892
],
"nikon corporation:nikon d750" : [
	[9020,-2890,-715,-4535,12436,2348,-934,1919,7086],
	1,150,3880
],
"nikon corporation:nikon d750" : [
	[9020,-2890,-715,-4535,12436,2348,-934,1919,7086],
	1,600,15520
],
"nikon corporation:nikon d780" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,251,3880
],
"nikon corporation:nikon d780" : [
	[9943,-3269,-839,-5323,13269,2259,-1198,2083,7557],
	1,1008,15520
],
"nikon corporation:nikon d7000" : [
	[8198,-2239,-724,-4871,12389,2798,-1043,2050,7181],
	1,0,15892
],
"nikon corporation:nikon d7000" : [
	[8198,-2239,-724,-4871,12389,2798,-1043,2050,7181],
	1,0,3972
],
"nikon corporation:nikon d7100" : [
	[8322,-3112,-1047,-6367,14342,2179,-988,1638,6394],
	1,0,15892
],
"nikon corporation:nikon d7100" : [
	[8322,-3112,-1047,-6367,14342,2179,-988,1638,6394],
	1,0,3972
],
"nikon corporation:nikon d7200" : [
	[8322,-3112,-1047,-6367,14342,2179,-988,1638,6394],
	1,600,15892
],
"nikon corporation:nikon d7200" : [
	[8322,-3112,-1047,-6367,14342,2179,-988,1638,6394],
	1,150,3972
],
"nikon corporation:nikon d7500" : [
	[8813,-3210,-1036,-4703,12868,2021,-1054,1940,6129],
	1,100,3880
],
"nikon corporation:nikon d7500" : [
	[8813,-3210,-1036,-4703,12868,2021,-1054,1940,6129],
	1,400,15520
],
"nikon corporation:nikon d70s" : [
	[7732,-2422,-789,-8238,15884,2498,-859,783,7330],
	0,0,4095
],
"nikon corporation:nikon d80" : [
	[8629,-2410,-883,-9055,16940,2171,-1490,1363,8520],
	3,0,3880
],
"nikon corporation:nikon d80" : [
	[8629,-2410,-883,-9055,16940,2171,-1490,1363,8520],
	3,0,3880
],
"nikon corporation:nikon d800" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,15520
],
"nikon corporation:nikon d800" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,15520
],
"nikon corporation:nikon d800" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,15520
],
"nikon corporation:nikon d800" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,3880
],
"nikon corporation:nikon d800" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,3880
],
"nikon corporation:nikon d800e" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,15520
],
"nikon corporation:nikon d800e" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,15520
],
"nikon corporation:nikon d800e" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,15520
],
"nikon corporation:nikon d800e" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,3880
],
"nikon corporation:nikon d800e" : [
	[7866,-2108,-555,-4869,12483,2681,-1176,2069,7501],
	1,0,3880
],
"nikon corporation:nikon d810" : [
	[9369,-3195,-791,-4488,12430,2301,-893,1796,6872],
	-1,0,65535
],
"nikon corporation:nikon d810" : [
	[9369,-3195,-791,-4488,12430,2301,-893,1796,6872],
	1,150,3880
],
"nikon corporation:nikon d810" : [
	[9369,-3195,-791,-4488,12430,2301,-893,1796,6872],
	1,150,3880
],
"nikon corporation:nikon d810" : [
	[9369,-3195,-791,-4488,12430,2301,-893,1796,6872],
	1,600,15520
],
"nikon corporation:nikon d810" : [
	[9369,-3195,-791,-4488,12430,2301,-893,1796,6872],
	1,600,15520
],
"nikon corporation:nikon d850" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,100,3880
],
"nikon corporation:nikon d850" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,100,3880
],
"nikon corporation:nikon d850" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,400,15520
],
"nikon corporation:nikon d850" : [
	[10405,-3755,-1270,-5461,13787,1793,-1040,2015,6785],
	1,400,15520
],
"nikon corporation:nikon d4s" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	-1,0,65535
],
"nikon corporation:nikon d4s" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,192,3880
],
"nikon corporation:nikon d4s" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,192,3880
],
"nikon corporation:nikon d4s" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,768,15520
],
"nikon corporation:nikon d4s" : [
	[8598,-2848,-857,-5618,13606,2195,-1002,1773,7137],
	1,768,15520
],
"nikon corporation:nikon d90" : [
	[7309,-1403,-519,-8474,16008,2622,-2434,2826,8064],
	3,0,3767
],
"nikon corporation:nikon d90" : [
	[7309,-1403,-519,-8474,16008,2622,-2434,2826,8064],
	3,0,3767
],
"nikon corporation:nikon 1 j1" : [
	[8994,-2667,-865,-4594,12324,2552,-699,1786,6260],
	1,0,3300
],
"nikon corporation:nikon 1 j2" : [
	[8994,-2667,-865,-4594,12324,2552,-699,1786,6260],
	1,0,4095
],
"nikon corporation:nikon 1 j3" : [
	[6588,-1305,-693,-3277,10987,2634,-355,2016,5106],
	1,0,4095
],
"nikon corporation:nikon 1 j4" : [
	[5958,-1559,-571,-4021,11453,2939,-634,1548,5087],
	1,200,4000
],
"nikon corporation:nikon 1 j5" : [
	[7520,-2518,-645,-3844,12102,1945,-913,2249,6835],
	1,200,3800
],
"nikon corporation:nikon 1 j5" : [
	[7520,-2518,-645,-3844,12102,1945,-913,2249,6835],
	1,200,3800
],
"nikon corporation:nikon 1 s1" : [
	[8994,-2667,-865,-4594,12324,2552,-699,1786,6260],
	1,0,3300
],
"nikon corporation:nikon 1 s2" : [
	[6612,-1342,-618,-3338,11055,2623,-174,1792,5075],
	1,200,4095
],
"nikon corporation:nikon 1 v1" : [
	[8994,-2667,-865,-4594,12324,2552,-699,1786,6260],
	1,0,3300
],
"nikon corporation:nikon 1 v2" : [
	[6588,-1305,-693,-3277,10987,2634,-355,2016,5106],
	1,0,4095
],
"nikon corporation:nikon 1 v3" : [
	[5958,-1559,-571,-4021,11453,2939,-634,1548,5087],
	1,200,4000
],
"nikon corporation:nikon 1 v3" : [
	[5958,-1559,-571,-4021,11453,2939,-634,1548,5087],
	1,200,4000
],
"nikon corporation:nikon 1 aw1" : [
	[6588,-1305,-693,-3277,10987,2634,-355,2016,5106],
	1,0,4095
],
"nikon:e5400" : [
	[9349,-2987,-1001,-7919,15766,2266,-2098,2680,6839],
	0,0,4095
],
"nikon:coolpix p330" : [
	[10321,-3920,-931,-2750,11146,1824,-442,1545,5539],
	1,3200,65000
],
"nikon:coolpix p340" : [
	[10321,-3920,-931,-2750,11146,1824,-442,1545,5539],
	1,200,3800
],
"nikon:coolpix p340" : [
	[10321,-3920,-931,-2750,11146,1824,-442,1545,5539],
	1,200,3800
],
"nikon corporation:coolpix a" : [
	[8198,-2239,-724,-4871,12389,2798,-1043,2050,7181],
	1,0,15892
],
"nikon corporation:coolpix a1000" : [
	[10601,-3487,-1127,-2931,11443,1676,-587,1740,5278],
	1,0,3890
],
"nikon:coolpix b700" : [
	[14387,-6014,-1299,-1357,9975,1616,467,1047,4744],
	1,200,4000
],
"nikon:coolpix b700" : [
	[14387,-6014,-1299,-1357,9975,1616,467,1047,4744],
	1,200,4000
],
"nikon:coolpix p6000" : [
	[9698,-3367,-914,-4706,12584,2368,-837,968,5801],
	1,0,4095
],
"nikon:coolpix p7000" : [
	[11432,-3679,-1111,-3169,11239,2202,-791,1380,4455],
	1,0,4095
],
"nikon:coolpix p7100" : [
	[11053,-4269,-1024,-1976,10182,2088,-526,1263,4469],
	1,0,3800
],
"nikon:coolpix p7700" : [
	[10321,-3920,-931,-2750,11146,1824,-442,1545,5539],
	1,3200,65000
],
"nikon:coolpix p7800" : [
	[10321,-3920,-931,-2750,11146,1824,-442,1545,5539],
	1,3200,65000
],
"nikon corporation:coolpix p950" : [
	[13307,-5641,-1290,-2048,10581,1689,-64,1222,5176],
	1,200,4095
],
"nikon corporation:coolpix p1000" : [
	[14294,-6116,-1333,-1628,10219,1637,-14,1158,5022],
	1,200,4095
],
"olympus optical co.,ltd:c5050z" : [
	[10508,-3124,-1273,-6079,14294,1901,-1653,2306,6237],
	-1,0,4095
],
"olympus corporation:c5060wz" : [
	[10445,-3362,-1307,-7662,15690,2058,-1135,1176,7602],
	-1,0,4095
],
"olympus corporation:c8080wz" : [
	[8606,-2509,-1014,-8238,15714,2703,-942,979,7760],
	-1,0,4095
],
"olympus corporation:e-1" : [
	[11846,-4767,-945,-7027,15878,1089,-2699,4122,8311],
	-1,65,4095
],
"olympus corporation:tg-4" : [
	[11426,-4159,-1126,-2066,10678,1593,-120,1327,4998],
	-1,0,4000
],
"olympus corporation:tg-5" : [
	[10899,-3833,-1082,-2112,10736,1575,-267,1452,5269],
	-1,256,4000
],
"olympus corporation:tg-6" : [
	[10899,-3833,-1082,-2112,10736,1575,-267,1452,5269],
	-1,257,4000
],
"olympus imaging corp.:c7070wz" : [
	[10252,-3531,-1095,-7114,14850,2436,-1451,1723,6365],
	-1,0,4095
],
"olympus imaging corp.:e-3" : [
	[9487,-2875,-1115,-7533,15606,2010,-1618,2100,7389],
	-1,65,4015
],
"olympus imaging corp.:e-30" : [
	[8144,-1861,-1111,-7763,15894,1929,-1865,2542,7607],
	-1,65,4015
],
"olympus imaging corp.:e-300" : [
	[7828,-1761,-348,-5788,14071,1830,-2853,4518,6557],
	-1,63,4095
],
"olympus imaging corp.:e-330" : [
	[8961,-2473,-1084,-7979,15990,2067,-2319,3035,8249],
	-1,77,4095
],
"olympus imaging corp.:e-400" : [
	[6169,-1483,-21,-7107,14761,2536,-2904,3580,8568],
	-1,96,4095
],
"olympus imaging corp.:e-410" : [
	[8856,-2582,-1026,-7761,15766,2082,-2009,2575,7469],
	-1,72,3500
],
"olympus imaging corp.:e-420" : [
	[8746,-2425,-1095,-7594,15612,2073,-1780,2309,7416],
	-1,68,4015
],
"olympus imaging corp.:e-450" : [
	[8745,-2425,-1095,-7594,15613,2073,-1780,2309,7416],
	-1,69,4015
],
"olympus imaging corp.:e-500" : [
	[8136,-1968,-299,-5481,13742,1871,-2556,4205,6630],
	-1,63,3967
],
"olympus imaging corp.:e-510" : [
	[8785,-2529,-1033,-7639,15624,2112,-1783,2300,7817],
	-1,72,3500
],
"olympus imaging corp.:e-520" : [
	[8344,-2322,-1020,-7596,15635,2048,-1748,2269,7287],
	-1,69,4015
],
"olympus imaging corp.:e-600" : [
	[8453,-2198,-1092,-7609,15681,2008,-1725,2337,7824],
	-1,64,4095
],
"olympus imaging corp.:e-620" : [
	[8453,-2198,-1092,-7609,15681,2008,-1725,2337,7824],
	-1,64,4095
],
"olympus imaging corp.:sh-2" : [
	[10156,-3425,-1077,-2611,11177,1624,-385,1592,5080],
	-1,200,4000
],
"olympus imaging corp.:sp320" : [
	[11766,-4445,-1067,-6901,14421,2707,-1029,1217,7572],
	-1,0,4095
],
"olympus imaging corp.:sp350" : [
	[12078,-4836,-1069,-6671,14306,2578,-786,939,7418],
	-1,0,4095
],
"olympus imaging corp.:sp500uz" : [
	[9493,-3415,-666,-5211,12334,3260,-1548,2262,6482],
	-1,0,4095
],
"olympus imaging corp.:e-5" : [
	[11200,-3783,-1325,-4576,12593,2206,-695,1742,7504],
	-1,80,4095
],
"olympus optical co.,ltd:e-10" : [
	[12745,-4500,-1416,-6062,14542,1580,-1934,2256,6603],
	-1,32,1023
],
"olympus optical co.,ltd:e-20,e-20n,e-20p" : [
	[13173,-4732,-1499,-5807,14036,1895,-2045,2452,7142],
	-1,0,4092
],
"olympus imaging corp.:e-m1" : [
	[7687,-1984,-606,-4327,11928,2721,-1381,2339,6452],
	-1,255,4095
],
"olympus corporation:e-m1x" : [
	[11896,-5110,-1076,-3181,11378,2048,-519,1224,5166],
	-1,252,4000
],
"olympus corporation:e-m1markii" : [
	[9383,-3170,-763,-2457,10702,2020,-384,1236,5552],
	-1,254,4000
],
"olympus corporation:e-m1markiii" : [
	[11896,-5110,-1076,-3181,11378,2048,-519,1224,5166],
	-1,256,4000
],
"olympus imaging corp.:e-m10" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,254,4000
],
"olympus corporation:e-m10markii" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,254,4000
],
"olympus corporation:e-m10 mark iii" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,254,4000
],
"olympus corporation:e-m10markiiis" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,254,4000
],
"olympus corporation:e-m10markiv" : [
	[9476,-3182,-765,-2613,10958,1893,-449,1315,5268],
	1,254,4000
],
"olympus imaging corp.:e-m5" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,255,4095
],
"olympus imaging corp.:e-m5markii" : [
	[9422,-3258,-711,-2655,10898,2015,-512,1354,5512],
	-1,187,4000
],
"olympus corporation:e-m5markiii" : [
	[11896,-5110,-1076,-3181,11378,2048,-519,1224,5166],
	1,257,4000
],
"olympus imaging corp.:e-p1" : [
	[8343,-2050,-1021,-7715,15705,2103,-1831,2380,8235],
	-1,55,4095
],
"olympus imaging corp.:e-pl1" : [
	[11408,-4289,-1215,-4286,12385,2118,-387,1467,7787],
	-1,55,4095
],
"olympus imaging corp.:e-pl2" : [
	[15030,-5552,-1806,-3987,12387,1767,-592,1670,7023],
	-1,45,4095
],
"olympus imaging corp.:e-pl3" : [
	[7575,-2159,-571,-3722,11341,2725,-1434,2819,6271],
	-1,45,4095
],
"olympus imaging corp.:e-pl5" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,0,4095
],
"olympus imaging corp.:e-pl6" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,0,4095
],
"olympus imaging corp.:e-pl7" : [
	[9197,-3190,-659,-2606,10830,2039,-458,1250,5458],
	-1,0,4095
],
"olympus corporation:e-pl8" : [
	[9197,-3190,-659,-2606,10830,2039,-458,1250,5458],
	-1,254,4095
],
"olympus corporation:e-pl9" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,248,4000
],
"olympus corporation:e-pl10" : [
	[9197,-3190,-659,-2606,10830,2039,-458,1250,5458],
	-1,253,4000
],
"olympus imaging corp.:e-p5" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,250,4095
],
"olympus imaging corp.:e-pm1" : [
	[7575,-2159,-571,-3722,11341,2725,-1434,2819,6271],
	-1,45,4095
],
"olympus imaging corp.:e-pm2" : [
	[8380,-2630,-639,-2887,10725,2496,-627,1427,5438],
	-1,250,4095
],
"olympus imaging corp.:e-p2" : [
	[8343,-2050,-1021,-7715,15705,2103,-1831,2380,8235],
	-1,55,4095
],
"olympus imaging corp.:e-p3" : [
	[7575,-2159,-571,-3722,11341,2725,-1434,2819,6271],
	-1,0,4095
],
"olympus corporation:e-p7" : [
	[9476,-3182,-765,-2613,10958,1893,-449,1315,5268],
	1,255,4000
],
"olympus corporation:pen-f" : [
	[9476,-3182,-765,-2613,10958,1893,-449,1315,5268],
	-1,254,4000
],
"olympus imaging corp.:xz-1" : [
	[10901,-4095,-1074,-1141,9208,2293,-62,1417,5158],
	-1,55,3972
],
"olympus imaging corp.:xz-2" : [
	[9777,-3483,-925,-2886,11297,1800,-602,1663,5134],
	-1,200,4092
],
"olympus imaging corp.:xz-10" : [
	[9777,-3483,-925,-2886,11297,1800,-602,1663,5134],
	-1,200,3900
],
"olympus imaging corp.:sp570uz" : [
	[11522,-4044,-1146,-4736,12172,2904,-988,1829,6039],
	-1,0,4095
],
"olympus imaging corp.:stylus1" : [
	[8360,-2420,-880,-3928,12353,1739,-1381,2416,5173],
	-1,200,3900
],
"olympus imaging corp.:stylus1,1s" : [
	[8360,-2420,-880,-3928,12353,1739,-1381,2416,5173],
	-1,200,3900
],
"om digital solutions:om-1" : [
	[9488,-3984,-714,-2887,10945,2229,-137,960,5786],
	1,254,4000
],
"om digital solutions:om-1markii" : [
	[9090,-3591,-756,-3252,11396,2109,-318,1059,5606],
	1,254,4095
],
"om digital solutions:om-5" : [
	[11896,-5110,-1076,-3181,11378,2048,-519,1224,5166],
	-1,256,4000
],
"om digital solutions:tg-7" : [
	[10899,-3833,-1082,-2112,10736,1575,-267,1452,5269],
	2,257,4000
],
"panasonic:dmc-cm1" : [
	[8770,-3194,-820,-2871,11281,1803,-513,1552,4434],
	-1,142,4095
],
"panasonic:dmc-cm1" : [
	[8770,-3194,-820,-2871,11281,1803,-513,1552,4434],
	-1,142,4095
],
"panasonic:dmc-fx150" : [
	[9082,-2907,-925,-6119,13377,3058,-1797,2641,5609],
	-1,15,3986
],
"panasonic:dmc-fx150" : [
	[9082,-2907,-925,-6119,13377,3058,-1797,2641,5609],
	-1,15,3986
],
"panasonic:dmc-fx150" : [
	[9082,-2907,-925,-6119,13377,3058,-1797,2641,5609],
	-1,15,3986
],
"panasonic:dmc-fx150" : [
	[9082,-2907,-925,-6119,13377,3058,-1797,2641,5609],
	-1,15,3986
],
"panasonic:dmc-fz28" : [
	[10109,-3488,-993,-5412,12812,2916,-1305,2140,5543],
	-1,15,3986
],
"panasonic:dmc-fz28" : [
	[10109,-3488,-993,-5412,12812,2916,-1305,2140,5543],
	-1,15,3986
],
"panasonic:dmc-fz28" : [
	[10109,-3488,-993,-5412,12812,2916,-1305,2140,5543],
	-1,15,3986
],
"panasonic:dmc-fz28" : [
	[10109,-3488,-993,-5412,12812,2916,-1305,2140,5543],
	-1,15,3986
],
"panasonic:dmc-fz150" : [
	[11904,-4541,-1189,-2355,10899,1662,-296,1586,4289],
	-1,145,3956
],
"panasonic:dmc-fz150" : [
	[11904,-4541,-1189,-2355,10899,1662,-296,1586,4289],
	-1,145,3956
],
"panasonic:dmc-fz150" : [
	[11904,-4541,-1189,-2355,10899,1662,-296,1586,4289],
	-1,143,3971
],
"panasonic:dmc-fz150" : [
	[11904,-4541,-1189,-2355,10899,1662,-296,1586,4289],
	-1,142,3971
],
"panasonic:dmc-fz150" : [
	[11904,-4541,-1189,-2355,10899,1662,-296,1586,4289],
	-1,142,3971
],
"panasonic:dmc-fz200" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,150,3956
],
"panasonic:dmc-fz200" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,150,3956
],
"panasonic:dmc-fz200" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,150,3956
],
"panasonic:dmc-fz200" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,150,3956
],
"panasonic:dmc-fz200" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,150,3956
],
"leica:v-lux 4" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,143,3956
],
"leica:v-lux 4" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,143,3956
],
"leica:v-lux 4" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,143,3956
],
"leica:v-lux 4" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,143,3956
],
"leica:v-lux 4" : [
	[8112,-2563,-740,-3730,11784,2197,-941,2075,4933],
	-1,143,3956
],
"panasonic:dmc-fz2000" : [
	[7386,-2443,-743,-3437,11864,1757,-608,1660,4766],
	-1,142,2095
],
"panasonic:dmc-fz2500" : [
	[7386,-2443,-743,-3437,11864,1757,-608,1660,4766],
	-1,142,2095
],
"panasonic:dmc-fz2000" : [
	[7386,-2443,-743,-3437,11864,1757,-608,1660,4766],
	-1,142,2095
],
"panasonic:dmc-fz2500" : [
	[7386,-2443,-743,-3437,11864,1757,-608,1660,4766],
	-1,142,2095
],
"panasonic:dmc-fz300" : [
	[8378,-2798,-769,-3068,11410,1877,-538,1792,4623],
	-1,143,4095
],
"panasonic:dmc-fz300" : [
	[8378,-2798,-769,-3068,11410,1877,-538,1792,4623],
	-1,143,4095
],
"panasonic:dmc-fz330" : [
	[8378,-2798,-769,-3068,11410,1877,-538,1792,4623],
	-1,142,4095
],
"panasonic:dmc-fz330" : [
	[8378,-2798,-769,-3068,11410,1877,-538,1792,4623],
	-1,142,4095
],
"panasonic:dmc-g1" : [
	[8199,-2065,-1056,-8124,16156,2033,-2458,3022,7220],
	-1,15,3986
],
"panasonic:dmc-g1" : [
	[8199,-2065,-1056,-8124,16156,2033,-2458,3022,7220],
	-1,15,3986
],
"panasonic:dmc-g1" : [
	[8199,-2065,-1056,-8124,16156,2033,-2458,3022,7220],
	-1,15,3986
],
"panasonic:dmc-g1" : [
	[8199,-2065,-1056,-8124,16156,2033,-2458,3022,7220],
	-1,15,3986
],
"panasonic:dmc-g2" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g2" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g2" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g2" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g2" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g10" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g10" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g10" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g10" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-g10" : [
	[10113,-3400,-1114,-4765,12683,2317,-377,1437,6710],
	-1,0,3900
],
"panasonic:dmc-gh1" : [
	[6299,-1466,-532,-6535,13852,2969,-2331,3112,5984],
	-1,0,3986
],
"panasonic:dmc-gh1" : [
	[6299,-1466,-532,-6535,13852,2969,-2331,3112,5984],
	-1,0,3986
],
"panasonic:dmc-gh1" : [
	[6299,-1466,-532,-6535,13852,2969,-2331,3112,5984],
	-1,0,3986
],
"panasonic:dmc-gh3" : [
	[6559,-1752,-491,-3672,11407,2586,-962,1875,5130],
	-1,155,3956
],
"panasonic:dmc-gh3" : [
	[6559,-1752,-491,-3672,11407,2586,-962,1875,5130],
	-1,155,3956
],
"panasonic:dmc-gh3" : [
	[6559,-1752,-491,-3672,11407,2586,-962,1875,5130],
	-1,155,3956
],
"panasonic:dmc-gh3" : [
	[6559,-1752,-491,-3672,11407,2586,-962,1875,5130],
	-1,155,3956
],
"panasonic:dmc-gh3" : [
	[6559,-1752,-491,-3672,11407,2586,-962,1875,5130],
	-1,155,3956
],
"panasonic:dmc-gh4" : [
	[7122,-2108,-512,-3155,11201,2231,-541,1423,5045],
	-1,142,4095
],
"panasonic:dmc-gh4" : [
	[7122,-2108,-512,-3155,11201,2231,-541,1423,5045],
	-1,142,4095
],
"panasonic:dmc-gh4" : [
	[7122,-2108,-512,-3155,11201,2231,-541,1423,5045],
	-1,142,4095
],
"panasonic:dmc-gh4" : [
	[7122,-2108,-512,-3155,11201,2231,-541,1423,5045],
	-1,142,4095
],
"panasonic:dmc-gh4" : [
	[7122,-2108,-512,-3155,11201,2231,-541,1423,5045],
	-1,142,4095
],
"panasonic:dmc-gf1" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,15,3986
],
"panasonic:dmc-gf1" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,15,3986
],
"panasonic:dmc-gf1" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,15,3986
],
"panasonic:dmc-gf1" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,15,3986
],
"panasonic:dmc-gf1" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,15,3986
],
"panasonic:dmc-gf2" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,150,3956
],
"panasonic:dmc-gf2" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,150,3956
],
"panasonic:dmc-gf2" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,150,3956
],
"panasonic:dmc-gf2" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,150,3956
],
"panasonic:dmc-gf2" : [
	[7888,-1902,-1011,-8106,16085,2099,-2353,2866,7330],
	-1,150,3956
],
"panasonic:dmc-gm1" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1s" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1s" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1s" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1s" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm1s" : [
	[6770,-1895,-744,-5232,13145,2303,-1664,2691,5703],
	-1,143,3971
],
"panasonic:dmc-gm5" : [
	[8238,-3244,-679,-3921,11814,2384,-836,2022,5852],
	-1,143,4095
],
"panasonic:dmc-gm5" : [
	[8238,-3244,-679,-3921,11814,2384,-836,2022,5852],
	-1,143,4095
],
"panasonic:dmc-gm5" : [
	[8238,-3244,-679,-3921,11814,2384,-836,2022,5852],
	-1,143,4095
],
"panasonic:dmc-gm5" : [
	[8238,-3244,-679,-3921,11814,2384,-836,2022,5852],
	-1,143,4095
],
"panasonic:dmc-gm5" : [
	[8238,-3244,-679,-3921,11814,2384,-836,2022,5852],
	-1,143,4095
],
"panasonic:dmc-g3" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,143,3956
],
"panasonic:dmc-g3" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,143,3956
],
"panasonic:dmc-g3" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,143,3956
],
"panasonic:dmc-g3" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,143,3956
],
"panasonic:dmc-g3" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,143,3956
],
"panasonic:dmc-g5" : [
	[7798,-2562,-740,-3879,11584,2613,-1055,2248,5434],
	-1,150,3956
],
"panasonic:dmc-g5" : [
	[7798,-2562,-740,-3879,11584,2613,-1055,2248,5434],
	-1,150,3956
],
"panasonic:dmc-g5" : [
	[7798,-2562,-740,-3879,11584,2613,-1055,2248,5434],
	-1,150,3956
],
"panasonic:dmc-g5" : [
	[7798,-2562,-740,-3879,11584,2613,-1055,2248,5434],
	-1,150,3956
],
"panasonic:dmc-g5" : [
	[7798,-2562,-740,-3879,11584,2613,-1055,2248,5434],
	-1,150,3956
],
"panasonic:dmc-g6" : [
	[8294,-2891,-651,-3869,11590,2595,-1183,2267,5352],
	-1,142,3956
],
"panasonic:dmc-g6" : [
	[8294,-2891,-651,-3869,11590,2595,-1183,2267,5352],
	-1,142,3956
],
"panasonic:dmc-g6" : [
	[8294,-2891,-651,-3869,11590,2595,-1183,2267,5352],
	-1,142,3956
],
"panasonic:dmc-g6" : [
	[8294,-2891,-651,-3869,11590,2595,-1183,2267,5352],
	-1,142,3956
],
"panasonic:dmc-g6" : [
	[8294,-2891,-651,-3869,11590,2595,-1183,2267,5352],
	-1,142,3956
],
"panasonic:dmc-g7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g70" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g70" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g70" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g70" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g70" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g80" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g81" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g85" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g80" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g81" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-g85" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf3" : [
	[9051,-2468,-1204,-5212,13276,2121,-1197,2510,6890],
	-1,150,3956
],
"panasonic:dmc-gf3" : [
	[9051,-2468,-1204,-5212,13276,2121,-1197,2510,6890],
	-1,150,3956
],
"panasonic:dmc-gf3" : [
	[9051,-2468,-1204,-5212,13276,2121,-1197,2510,6890],
	-1,150,3956
],
"panasonic:dmc-gf3" : [
	[9051,-2468,-1204,-5212,13276,2121,-1197,2510,6890],
	-1,150,3956
],
"panasonic:dmc-gf3" : [
	[9051,-2468,-1204,-5212,13276,2121,-1197,2510,6890],
	-1,150,3956
],
"panasonic:dmc-gf5" : [
	[8228,-2945,-660,-3938,11792,2430,-1094,2278,5793],
	-1,150,3956
],
"panasonic:dmc-gf5" : [
	[8228,-2945,-660,-3938,11792,2430,-1094,2278,5793],
	-1,150,3956
],
"panasonic:dmc-gf5" : [
	[8228,-2945,-660,-3938,11792,2430,-1094,2278,5793],
	-1,150,3956
],
"panasonic:dmc-gf5" : [
	[8228,-2945,-660,-3938,11792,2430,-1094,2278,5793],
	-1,150,3956
],
"panasonic:dmc-gf5" : [
	[8228,-2945,-660,-3938,11792,2430,-1094,2278,5793],
	-1,150,3956
],
"panasonic:dmc-gf6" : [
	[8130,-2801,-946,-3520,11289,2552,-1314,2511,5791],
	-1,150,3956
],
"panasonic:dmc-gf6" : [
	[8130,-2801,-946,-3520,11289,2552,-1314,2511,5791],
	-1,150,3956
],
"panasonic:dmc-gf6" : [
	[8130,-2801,-946,-3520,11289,2552,-1314,2511,5791],
	-1,150,3956
],
"panasonic:dmc-gf6" : [
	[8130,-2801,-946,-3520,11289,2552,-1314,2511,5791],
	-1,150,3956
],
"panasonic:dmc-gf6" : [
	[8130,-2801,-946,-3520,11289,2552,-1314,2511,5791],
	-1,150,3956
],
"panasonic:dmc-gf7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gf8" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dmc-gh2" : [
	[7780,-2410,-806,-3913,11724,2484,-1018,2390,5298],
	-1,15,3800
],
"panasonic:dmc-gh2" : [
	[7780,-2410,-806,-3913,11724,2484,-1018,2390,5298],
	-1,15,3800
],
"panasonic:dmc-gh2" : [
	[7780,-2410,-806,-3913,11724,2484,-1018,2390,5298],
	-1,15,3800
],
"panasonic:dmc-gh2" : [
	[7780,-2410,-806,-3913,11724,2484,-1018,2390,5298],
	-1,15,3800
],
"panasonic:dmc-gh2" : [
	[7780,-2410,-806,-3913,11724,2484,-1018,2390,5298],
	-1,15,3800
],
"panasonic:dmc-gh1" : [
	[6299,-1466,-532,-6535,13852,2969,-2331,3112,5984],
	-1,0,3986
],
"panasonic:dmc-fz35" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,150,3986
],
"panasonic:dmc-fz38" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,150,3986
],
"panasonic:dmc-fz35" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,143,3986
],
"panasonic:dmc-fz38" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,143,3986
],
"panasonic:dmc-fz35" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,143,3986
],
"panasonic:dmc-fz38" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,143,3986
],
"panasonic:dmc-fz35" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,150,3986
],
"panasonic:dmc-fz38" : [
	[9938,-2780,-890,-4604,12393,2480,-1117,2304,4620],
	-1,150,3986
],
"panasonic:dmc-fz45" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,150,3986
],
"panasonic:dmc-fz40" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,150,3986
],
"panasonic:dmc-fz45" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,150,3986
],
"panasonic:dmc-fz40" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,150,3986
],
"panasonic:dmc-fz45" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,143,3986
],
"panasonic:dmc-fz40" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,143,3986
],
"panasonic:dmc-fz45" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,143,3986
],
"panasonic:dmc-fz40" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,143,3986
],
"panasonic:dmc-fz45" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,143,3986
],
"panasonic:dmc-fz40" : [
	[13639,-5535,-1371,-1698,9633,2430,316,1152,4108],
	-1,143,3986
],
"panasonic:dmc-fz70" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,120,3971
],
"panasonic:dmc-fz72" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,120,3971
],
"panasonic:dmc-fz70" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,120,3971
],
"panasonic:dmc-fz72" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,120,3971
],
"panasonic:dmc-fz70" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,144,3956
],
"panasonic:dmc-fz72" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,144,3956
],
"panasonic:dmc-fz70" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,144,3956
],
"panasonic:dmc-fz72" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,144,3956
],
"panasonic:dmc-fz70" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,144,3956
],
"panasonic:dmc-fz72" : [
	[11532,-4324,-1066,-2375,10847,1749,-564,1699,4351],
	-1,144,3956
],
"panasonic:dmc-fz100" : [
	[16197,-6146,-1761,-2393,10765,1869,366,2238,5248],
	-1,120,3986
],
"panasonic:dmc-fz100" : [
	[16197,-6146,-1761,-2393,10765,1869,366,2238,5248],
	-1,120,3986
],
"panasonic:dmc-fz100" : [
	[16197,-6146,-1761,-2393,10765,1869,366,2238,5248],
	-1,120,3986
],
"panasonic:dmc-fz100" : [
	[16197,-6146,-1761,-2393,10765,1869,366,2238,5248],
	-1,120,3986
],
"panasonic:dmc-fz100" : [
	[16197,-6146,-1761,-2393,10765,1869,366,2238,5248],
	-1,120,3986
],
"panasonic:dmc-fz1000" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	-1,143,4095
],
"panasonic:dmc-fz1000" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	-1,142,4095
],
"panasonic:dmc-fz1000" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	-1,143,4095
],
"panasonic:dmc-fz1000" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	-1,143,4095
],
"panasonic:dmc-fz1000" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	-1,143,4095
],
"panasonic:dc-fz10002" : [
	[9803,-4185,-992,-4066,12578,1628,-838,1824,5288],
	-1,143,4095
],
"panasonic:dc-fz10002" : [
	[9803,-4185,-992,-4066,12578,1628,-838,1824,5288],
	-1,143,4095
],
"leica camera ag:v-lux 5" : [
	[9803,-4185,-992,-4066,12578,1628,-838,1824,5288],
	-1,143,4095
],
"leica camera ag:v-lux 5" : [
	[9803,-4185,-992,-4066,12578,1628,-838,1824,5288],
	-1,143,4095
],
"panasonic:dmc-gx1" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,150,3956
],
"panasonic:dmc-gx1" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,150,3956
],
"panasonic:dmc-gx1" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,150,3956
],
"panasonic:dmc-gx1" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,150,3956
],
"panasonic:dmc-gx1" : [
	[6763,-1919,-863,-3868,11515,2684,-1216,2387,5879],
	-1,150,3956
],
"panasonic:dmc-gx7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,150,3956
],
"panasonic:dmc-gx7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,150,3956
],
"panasonic:dmc-gx7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,150,3956
],
"panasonic:dmc-gx7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,150,3956
],
"panasonic:dmc-gx7" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,150,3956
],
"panasonic:dmc-gx8" : [
	[7564,-2263,-606,-3148,11239,2177,-540,1435,4853],
	-1,143,4095
],
"panasonic:dmc-gx8" : [
	[7564,-2263,-606,-3148,11239,2177,-540,1435,4853],
	-1,143,4095
],
"panasonic:dmc-gx85" : [
	[7771,-3020,-629,-4029,11950,2345,-821,1977,6119],
	-1,143,4095
],
"panasonic:dmc-gx80" : [
	[7771,-3020,-629,-4029,11950,2345,-821,1977,6119],
	-1,143,4095
],
"panasonic:dmc-gx7mk2" : [
	[7771,-3020,-629,-4029,11950,2345,-821,1977,6119],
	-1,143,4095
],
"panasonic:dmc-gx85" : [
	[7771,-3020,-629,-4029,11950,2345,-821,1977,6119],
	-1,143,4095
],
"panasonic:dmc-gx80" : [
	[7771,-3020,-629,-4029,11950,2345,-821,1977,6119],
	-1,143,4095
],
"panasonic:dmc-gx7mk2" : [
	[7771,-3020,-629,-4029,11950,2345,-821,1977,6119],
	-1,143,4095
],
"panasonic:dmc-lf1" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	-1,143,3971
],
"panasonic:dmc-lf1" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	-1,143,3956
],
"panasonic:dmc-lf1" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	-1,143,3971
],
"panasonic:dmc-lf1" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	-1,143,3956
],
"panasonic:dmc-lf1" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	-1,142,3971
],
"panasonic:dmc-lx3" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	-1,15,3971
],
"panasonic:dmc-lx3" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	-1,15,3971
],
"panasonic:dmc-lx3" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	-1,15,3971
],
"panasonic:dmc-lx3" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	-1,15,3971
],
"panasonic:dmc-lx3" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	-1,15,3971
],
"panasonic:dmc-lx15" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-lx9" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-lx10" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-lx15" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-lx9" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-lx10" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"leica:c (typ 112)" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	1,146,3956
],
"leica:c (typ 112)" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	1,146,3956
],
"leica:c (typ 112)" : [
	[9379,-3267,-816,-3227,11560,1881,-926,1928,5340],
	1,146,3956
],
"leica camera ag:c-lux" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	3,140,4095
],
"leica camera ag:c-lux" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	3,140,4095
],
"leica:digilux 2" : [
	[11340,-4069,-1275,-7555,15266,2448,-2960,3426,7685],
	1,0,4095
],
"leica:digilux 2" : [
	[11340,-4069,-1275,-7555,15266,2448,-2960,3426,7685],
	1,0,4095
],
"leica:d-lux 3" : [
	[8048,-2810,-623,-6450,13519,3272,-1700,2146,7049],
	0,0,3986
],
"leica:d-lux 3" : [
	[8048,-2810,-623,-6450,13519,3272,-1700,2146,7049],
	0,0,3986
],
"leica:v-lux (typ 114)" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	3,142,4095
],
"leica:v-lux (typ 114)" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	3,142,4095
],
"leica:v-lux (typ 114)" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	3,142,4095
],
"leica:v-lux (typ 114)" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	3,142,4095
],
"leica:v-lux (typ 114)" : [
	[7830,-2696,-763,-3325,11667,1866,-641,1712,4824],
	3,142,4095
],
"leica:v-lux 1" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	0,0,3986
],
"leica:v-lux 1" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	0,0,3986
],
"leica:v-lux 1" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	0,0,3986
],
"panasonic:dmc-l10" : [
	[8025,-1942,-1050,-7920,15904,2100,-2456,3005,7039],
	-1,0,3986
],
"panasonic:dmc-l10" : [
	[8025,-1942,-1050,-7920,15904,2100,-2456,3005,7039],
	-1,0,3986
],
"panasonic:dmc-fz30" : [
	[10976,-4029,-1141,-7918,15491,2600,-1670,2071,8246],
	-1,0,3971
],
"panasonic:dmc-fz30" : [
	[10976,-4029,-1141,-7918,15491,2600,-1670,2071,8246],
	-1,0,3971
],
"panasonic:dmc-fz50" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	-1,0,3986
],
"panasonic:dmc-fz50" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	-1,0,3986
],
"panasonic:dmc-fz50" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	-1,0,3986
],
"panasonic:dmc-fz50" : [
	[7906,-2709,-594,-6231,13351,3220,-1922,2631,6537],
	-1,0,3986
],
"panasonic:dmc-fz8" : [
	[8986,-2755,-802,-6341,13575,3077,-1476,2144,6379],
	-1,0,3986
],
"panasonic:dmc-fz8" : [
	[8986,-2755,-802,-6341,13575,3077,-1476,2144,6379],
	-1,0,3986
],
"panasonic:dmc-fz18" : [
	[9932,-3060,-935,-5809,13331,2753,-1267,2155,5575],
	-1,0,3986
],
"panasonic:dmc-fz18" : [
	[9932,-3060,-935,-5809,13331,2753,-1267,2155,5575],
	-1,0,3986
],
"panasonic:dmc-fz18" : [
	[9932,-3060,-935,-5809,13331,2753,-1267,2155,5575],
	-1,0,3986
],
"panasonic:dmc-fz18" : [
	[9932,-3060,-935,-5809,13331,2753,-1267,2155,5575],
	-1,0,3986
],
"panasonic:dmc-l1" : [
	[8054,-1885,-1025,-8349,16367,2040,-2805,3542,7629],
	-1,0,3986
],
"panasonic:dmc-l1" : [
	[8054,-1885,-1025,-8349,16367,2040,-2805,3542,7629],
	-1,0,3986
],
"leica:digilux 3" : [
	[8054,-1885,-1025,-8349,16367,2040,-2805,3542,7629],
	-1,0,3986
],
"leica:digilux 3" : [
	[8054,-1885,-1025,-8349,16367,2040,-2805,3542,7629],
	-1,0,3986
],
"panasonic:dmc-lx2" : [
	[8048,-2810,-623,-6450,13519,3272,-1700,2146,7049],
	-1,0,3986
],
"panasonic:dmc-lx2" : [
	[8048,-2810,-623,-6450,13519,3272,-1700,2146,7049],
	-1,0,3986
],
"leica:d-lux 4" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	0,15,3971
],
"leica:d-lux 4" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	0,15,3971
],
"leica:d-lux 4" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	0,15,3971
],
"leica:d-lux 4" : [
	[8128,-2668,-655,-6134,13307,3161,-1782,2568,6083],
	0,15,3971
],
"panasonic:dmc-lx5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	-1,150,3986
],
"panasonic:dmc-lx5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	-1,150,3986
],
"panasonic:dmc-lx5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	-1,150,3986
],
"panasonic:dmc-lx5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	-1,150,3986
],
"panasonic:dmc-lx5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	-1,150,3986
],
"leica:d-lux 5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	2,150,3986
],
"leica:d-lux 5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	2,150,3986
],
"leica:d-lux 5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	2,150,3986
],
"leica:d-lux 5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	2,150,3986
],
"leica:d-lux 5" : [
	[10909,-4295,-948,-1333,9306,2399,22,1738,4582],
	2,150,3986
],
"panasonic:dmc-lx7" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	-1,150,3971
],
"panasonic:dmc-lx7" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	-1,150,3971
],
"panasonic:dmc-lx7" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	-1,150,3971
],
"panasonic:dmc-lx7" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	-1,150,3971
],
"panasonic:dmc-lx7" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	-1,150,3971
],
"leica:d-lux 6" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	2,150,3971
],
"leica:d-lux 6" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	2,150,3971
],
"leica:d-lux 6" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	2,150,3971
],
"leica:d-lux 6" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	2,150,3971
],
"leica:d-lux 6" : [
	[10148,-3743,-991,-2837,11366,1659,-701,1893,4899],
	2,150,3971
],
"leica:d-lux (typ 109)" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	0,143,4095
],
"leica:d-lux (typ 109)" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	0,143,4095
],
"leica:d-lux (typ 109)" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	0,143,4095
],
"leica:d-lux (typ 109)" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	0,143,4095
],
"leica:d-lux (typ 109)" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	0,143,4095
],
"leica camera ag:d-lux 7" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,143,4095
],
"leica camera ag:d-lux 7" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,143,4095
],
"leica camera ag:d-lux 7" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,144,4095
],
"leica camera ag:d-lux 7" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,144,4095
],
"leica camera ag:d-lux 7" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,144,4095
],
"panasonic:dmc-lx1" : [
	[10704,-4187,-1230,-8314,15952,2501,-920,945,8927],
	-1,0,3971
],
"panasonic:dmc-lx1" : [
	[10704,-4187,-1230,-8314,15952,2501,-920,945,8927],
	-1,0,3971
],
"panasonic:dmc-lx100" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	-1,143,4095
],
"panasonic:dmc-lx100" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	-1,143,4095
],
"panasonic:dmc-lx100" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	-1,143,4095
],
"panasonic:dmc-lx100" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	-1,143,4095
],
"panasonic:dmc-lx100" : [
	[8844,-3538,-768,-3709,11762,2200,-698,1792,5220],
	-1,143,4095
],
"panasonic:dc-lx100m2" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,143,4095
],
"panasonic:dc-lx100m2" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,143,4095
],
"panasonic:dc-lx100m2" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,144,4095
],
"panasonic:dc-lx100m2" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,144,4095
],
"panasonic:dc-lx100m2" : [
	[8585,-3127,-833,-4005,12250,1953,-650,1494,4862],
	-1,144,4095
],
"panasonic:dc-s1" : [
	[9744,-3905,-779,-4899,12807,2324,-798,1630,5827],
	-1,511,16380
],
"panasonic:dc-s1" : [
	[9744,-3905,-779,-4899,12807,2324,-798,1630,5827],
	-1,511,16380
],
"panasonic:dc-s1h" : [
	[9397,-3719,-805,-5425,13326,2309,-972,1715,6034],
	-1,510,16380
],
"panasonic:dc-s1h" : [
	[9397,-3719,-805,-5425,13326,2309,-972,1715,6034],
	-1,510,16380
],
"panasonic:dc-s5" : [
	[9744,-3905,-779,-4899,12807,2324,-798,1630,5827],
	-1,509,16380
],
"panasonic:dc-s5" : [
	[9744,-3905,-779,-4899,12807,2324,-798,1630,5827],
	-1,509,16380
],
"panasonic:dc-s1r" : [
	[11822,-5321,-1249,-5958,15114,766,-614,1264,7043],
	-1,510,16380
],
"panasonic:dc-s1r" : [
	[11822,-5321,-1249,-5958,15114,766,-614,1264,7043],
	-1,510,16380
],
"panasonic:dmc-tz60" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3971
],
"panasonic:dmc-tz60" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3971
],
"panasonic:dmc-tz60" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3956
],
"panasonic:dmc-tz60" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3956
],
"panasonic:dmc-tz60" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3956
],
"panasonic:dmc-tz61" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3971
],
"panasonic:dmc-zs40" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,145,3971
],
"panasonic:dmc-tz61" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-zs40" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-tz61" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-zs40" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-tz61" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-zs40" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-tz61" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-zs40" : [
	[8607,-2822,-808,-3755,11930,2049,-820,2060,5224],
	-1,146,3971
],
"panasonic:dmc-tz71" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-zs50" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz70" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz71" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-zs50" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz70" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz71" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,142,3971
],
"panasonic:dmc-zs50" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,142,3971
],
"panasonic:dmc-tz70" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,142,3971
],
"panasonic:dmc-tz71" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-zs50" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz70" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz71" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-zs50" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz70" : [
	[8802,-3135,-789,-3151,11468,1904,-550,1745,4810],
	-1,143,3971
],
"panasonic:dmc-tz81" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-zs60" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-tz80" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-tz85" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-tz81" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-zs60" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-tz80" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-tz85" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,142,4095
],
"panasonic:dmc-tz100" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-zs100" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-zs110" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tz101" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tz110" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tx1" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tz100" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-zs100" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-zs110" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tz101" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tz110" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dmc-tx1" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-fz82" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dc-fz80" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dmc-fz80" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dmc-fz85" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dc-fz82" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dc-fz80" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dmc-fz80" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dmc-fz85" : [
	[8550,-2908,-842,-3195,11529,1881,-338,1603,4631],
	-1,143,4095
],
"panasonic:dc-gh5" : [
	[7641,-2336,-605,-3218,11299,2187,-485,1338,5121],
	-1,143,4095
],
"panasonic:dc-gh5" : [
	[7641,-2336,-605,-3218,11299,2187,-485,1338,5121],
	-1,143,4095
],
"panasonic:dc-gh5s" : [
	[6929,-2355,-708,-4192,12534,1828,-1097,1989,5195],
	-1,510,8000
],
"panasonic:dc-gh5s" : [
	[6929,-2355,-708,-4192,12534,1828,-1097,1989,5195],
	-1,510,8000
],
"panasonic:dc-gh5s" : [
	[6929,-2355,-708,-4192,12534,1828,-1097,1989,5195],
	-1,510,8000
],
"panasonic:dc-gh5s" : [
	[6929,-2355,-708,-4192,12534,1828,-1097,1989,5195],
	-1,510,8000
],
"panasonic:dc-gh5s" : [
	[6929,-2355,-708,-4192,12534,1828,-1097,1989,5195],
	-1,510,8000
],
"panasonic:dc-gh5m2" : [
	[9300,-3659,-755,-2981,10988,2287,-190,1077,5016],
	-1,129,4088
],
"panasonic:dc-gh5m2" : [
	[9300,-3659,-755,-2981,10988,2287,-190,1077,5016],
	-1,129,4088
],
"panasonic:dc-g9" : [
	[7685,-2375,-634,-3687,11700,2249,-748,1546,5111],
	-1,148,4095
],
"panasonic:dc-g9" : [
	[7685,-2375,-634,-3687,11700,2249,-748,1546,5111],
	-1,148,4095
],
"panasonic:dc-g95" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g90" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g91" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g95d" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g99" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g99d" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g95" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g90" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g91" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g95d" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g99" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-g99d" : [
	[9657,-3963,-748,-3361,11378,2258,-568,1415,5158],
	-1,144,4095
],
"panasonic:dc-gf9" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gx800" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gx850" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gf9" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gx800" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gx850" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-g100" : [
	[8370,-2869,-710,-3389,11372,2298,-640,1599,4887],
	-1,144,4095
],
"panasonic:dc-g100d" : [
	[8370,-2869,-710,-3389,11372,2298,-640,1599,4887],
	-1,144,4095
],
"panasonic:dc-g110" : [
	[8370,-2869,-710,-3389,11372,2298,-640,1599,4887],
	-1,144,4095
],
"panasonic:dc-g100" : [
	[8370,-2869,-710,-3389,11372,2298,-640,1599,4887],
	-1,144,4095
],
"panasonic:dc-g100d" : [
	[8370,-2869,-710,-3389,11372,2298,-640,1599,4887],
	-1,144,4095
],
"panasonic:dc-g110" : [
	[8370,-2869,-710,-3389,11372,2298,-640,1599,4887],
	-1,144,4095
],
"panasonic:dc-gx880" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gf10" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:gf90" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gx880" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gf10" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:gf90" : [
	[7610,-2780,-576,-4614,12195,2733,-1375,2393,6490],
	-1,143,4095
],
"panasonic:dc-gx9" : [
	[7564,-2263,-606,-3148,11239,2177,-540,1435,4853],
	-1,143,4095
],
"panasonic:dc-gx7mk3" : [
	[7564,-2263,-606,-3148,11239,2177,-540,1435,4853],
	-1,143,4095
],
"panasonic:dc-gx9" : [
	[7564,-2263,-606,-3148,11239,2177,-540,1435,4853],
	-1,143,4095
],
"panasonic:dc-gx7mk3" : [
	[7564,-2263,-606,-3148,11239,2177,-540,1435,4853],
	-1,143,4095
],
"panasonic:dc-tz90" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-tz91" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-zs70" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-fz91" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-fz92" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-fz93" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-tz90" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-tz91" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-zs70" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-fz91" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-fz92" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-fz93" : [
	[9052,-3117,-883,-3045,11346,1927,-205,1520,4730],
	-1,139,4095
],
"panasonic:dc-tz96" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-tz95" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-tz95d" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-zs80" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-tz96" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-tz95" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-tz95d" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-zs80" : [
	[12194,-5340,-1329,-3035,11394,1858,-50,1418,5219],
	-1,142,4095
],
"panasonic:dc-tz202" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz200" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz200d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz202d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz220" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz220d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs200" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs200d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs220" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs220d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz202" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz200" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz200d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz202d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz220" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-tz220d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs200" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs200d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs220" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"panasonic:dc-zs220d" : [
	[7790,-2736,-755,-3452,11870,1769,-628,1647,4898],
	-1,142,4095
],
"pentax corporation:pentax k100d" : [
	[11095,-3157,-1324,-8377,15834,2720,-1108,947,11688],
	1,127,3950
],
"pentax corporation:pentax k110d" : [
	[11095,-3157,-1324,-8377,15834,2720,-1108,947,11688],
	1,127,4095
],
"pentax corporation:pentax k100d super" : [
	[11095,-3157,-1324,-8377,15834,2720,-1108,947,11688],
	1,127,4095
],
"pentax:pentax k100d" : [
	[11095,-3157,-1324,-8377,15834,2720,-1108,947,11688],
	1,127,3950
],
"pentax:pentax k110d" : [
	[11095,-3157,-1324,-8377,15834,2720,-1108,947,11688],
	1,127,4095
],
"pentax corporation:pentax *ist d" : [
	[9651,-2059,-1189,-8881,16512,2487,-1460,1345,10687],
	1,128,4095
],
"pentax corporation:pentax *ist dl" : [
	[10829,-2838,-1115,-8339,15817,2696,-837,680,11939],
	1,128,4095
],
"pentax corporation:pentax *ist dl2" : [
	[10504,-2438,-1189,-8603,16207,2531,-1022,863,12242],
	1,127,3950
],
"pentax corporation:pentax *ist ds" : [
	[10371,-2333,-1206,-8688,16231,2602,-1230,1116,11282],
	1,128,3950
],
"pentax corporation:pentax k10d" : [
	[9566,-2863,-803,-7170,15172,2112,-818,803,9705],
	1,0,4095
],
"pentax corporation:pentax k20d" : [
	[9427,-2714,-868,-7493,16092,1373,-2199,3264,7180],
	0,0,4095
],
"pentax:pentax k20d" : [
	[9427,-2714,-868,-7493,16092,1373,-2199,3264,7180],
	0,0,4095
],
"pentax corporation:pentax k200d" : [
	[9186,-2678,-907,-8693,16517,2260,-1129,1094,8524],
	1,0,4095
],
"ricoh imaging company, ltd.:pentax k-s1" : [
	[8512,-3211,-787,-4167,11966,2487,-638,1288,6054],
	1,32,4062
],
"ricoh imaging company, ltd.:pentax k-s2" : [
	[8662,-3280,-798,-3928,11771,2444,-586,1232,6054],
	1,0,3839
],
"ricoh imaging company, ltd.:pentax k-70" : [
	[8113,-2078,-1275,-4359,12953,1514,-1091,1955,6044],
	1,64,16319
],
"ricoh imaging company, ltd.:pentax k-1" : [
	[8827,-2829,-1238,-3611,12203,1549,-897,1687,6291],
	1,64,16316
],
"ricoh imaging company, ltd.:pentax k-1 mark ii" : [
	[8952,-2869,-1256,-3612,12204,1550,-934,1757,6549],
	1,64,16316
],
"ricoh imaging company, ltd.:pentax k-3" : [
	[7415,-2052,-721,-5186,12788,2682,-1446,2157,6773],
	1,1,15868
],
"ricoh imaging company, ltd.:pentax k-3 ii" : [
	[7415,-2052,-721,-5186,12788,2682,-1446,2157,6773],
	1,1,15865
],
"ricoh imaging company, ltd.:pentax k-3 mark iii" : [
	[9251,-3817,-1069,-4627,12667,2175,-798,1660,5633],
	1,64,16315
],
"pentax:pentax k-5" : [
	[8713,-2833,-743,-4342,11900,2772,-722,1543,6247],
	0,512,16383
],
"pentax:pentax k-5 ii" : [
	[8170,-2725,-639,-4440,12017,2744,-771,1465,6599],
	0,512,16383
],
"pentax:pentax k-5 ii s" : [
	[8170,-2725,-639,-4440,12017,2744,-771,1465,6599],
	0,512,15863
],
"pentax:pentax k-7" : [
	[9142,-2947,-678,-8648,16967,1663,-2224,2898,8615],
	0,0,4095
],
"pentax:pentax k-m" : [
	[11057,-3604,-1155,-5152,13046,2329,-282,375,8104],
	1,0,4095
],
"pentax:pentax k-x" : [
	[8843,-2837,-625,-5025,12644,2668,-411,1234,7410],
	0,41,4095
],
"pentax:pentax k-r" : [
	[9895,-3077,-850,-5304,13035,2521,-883,1768,6936],
	0,64,4000
],
"ricoh imaging company, ltd.:pentax kf" : [
	[8113,-2078,-1275,-4359,12953,1514,-1091,1955,6044],
	1,64,16319
],
"ricoh imaging company, ltd.:pentax kp" : [
	[8617,-3228,-1034,-4674,12821,2044,-803,1577,5728],
	1,128,16254
],
"pentax:pentax k200d" : [
	[9186,-2678,-907,-8693,16517,2260,-1129,1094,8524],
	1,0,4095
],
"pentax:pentax k2000" : [
	[11057,-3604,-1155,-5152,13046,2329,-282,375,8104],
	1,0,4095
],
"pentax:pentax 645d" : [
	[9814,-2716,-1439,-5049,13907,1166,-1830,3836,5706],
	0,0,15767
],
"ricoh imaging company, ltd.:pentax 645z" : [
	[9551,-3012,-1235,-3685,12133,1721,-1019,1887,6544],
	1,1,16316
],
"samsung:ex2f" : [
	[10648,-3897,-1055,-2022,10573,1668,-492,1611,4742],
	1,0,4000
],
"samsung:ex1" : [
	[8898,-2498,-994,-3144,11328,2066,-760,1381,4576],
	1,0,16383
],
"samsung:nx mini" : [
	[5222,-1196,-550,-6540,14649,2009,-1666,2819,5657],
	1,0,4000
],
"samsung:nx1" : [
	[10686,-4042,-1052,-3595,13238,276,-464,1259,5931],
	2,128,16100
],
"samsung:nx1" : [
	[10686,-4042,-1052,-3595,13238,276,-464,1259,5931],
	2,32,4000
],
"samsung:nx5" : [
	[10332,-3234,-1168,-6111,14639,1520,-1352,2647,8331],
	0,0,4095
],
"samsung:nx10" : [
	[10332,-3234,-1168,-6111,14639,1520,-1352,2647,8331],
	0,0,4095
],
"samsung:nx11" : [
	[10332,-3234,-1168,-6111,14639,1520,-1352,2647,8331],
	0,0,4095
],
"samsung:nx100" : [
	[10332,-3234,-1168,-6111,14639,1520,-1352,2647,8331],
	0,0,4095
],
"samsung:nx1000" : [
	[6933,-2268,-753,-4921,13387,1647,-803,1641,6096],
	2,0,4095
],
"samsung:nx1100" : [
	[6933,-2268,-753,-4921,13387,1647,-803,1641,6096],
	2,0,4095
],
"samsung:nx20" : [
	[6933,-2268,-753,-4921,13387,1647,-803,1641,6096],
	2,0,4095
],
"samsung:nx200" : [
	[6933,-2268,-753,-4921,13387,1647,-803,1641,6096],
	2,0,4095
],
"samsung:nx210" : [
	[6933,-2268,-753,-4921,13387,1647,-803,1641,6096],
	2,0,4095
],
"samsung:nx2000" : [
	[7557,-2522,-739,-4679,12949,1894,-840,1777,5311],
	2,0,4095
],
"samsung:nx30" : [
	[7557,-2522,-739,-4679,12949,1894,-840,1777,5311],
	2,0,4095
],
"samsung:nx300" : [
	[7557,-2522,-739,-4679,12949,1894,-840,1777,5311],
	2,0,4095
],
"samsung:nx300m" : [
	[7557,-2522,-739,-4679,12949,1894,-840,1777,5311],
	2,0,4095
],
"samsung:nx3000" : [
	[8060,-2933,-761,-4504,12890,1762,-630,1489,5227],
	2,0,4095
],
"samsung:nx3300" : [
	[8060,-2933,-761,-4504,12890,1762,-630,1489,5227],
	2,0,4095
],
"samsung:nx500" : [
	[10686,-4042,-1052,-3595,13238,276,-464,1259,5931],
	2,128,16100
],
"samsung:nx500" : [
	[10686,-4042,-1052,-3595,13238,276,-464,1259,5931],
	2,32,4000
],
"samsung:ek-gn120" : [
	[7557,-2522,-739,-4679,12949,1894,-840,1777,5311],
	2,0,4095
],
"samsung:wb2000" : [
	[12093,-3557,-1155,-1000,9534,1733,-22,1787,4576],
	1,0,4095
],
"sony:dsc-rx0" : [
	[9396,-3507,-843,-2497,11111,1572,-343,1355,5089],
	1,800,16620
],
"sony:dsc-rx0m2" : [
	[9396,-3507,-843,-2497,11111,1572,-343,1355,5089],
	1,800,16300
],
"sony:dsc-rx10" : [
	[6679,-1825,-745,-5047,13256,1953,-1580,2422,5183],
	1,800,16300
],
"sony:dsc-rx10m2" : [
	[6679,-1825,-745,-5047,13256,1953,-1580,2422,5183],
	1,800,16300
],
"sony:dsc-rx10m3" : [
	[6679,-1825,-745,-5047,13256,1953,-1580,2422,5183],
	1,800,16300
],
"sony:dsc-rx10m4" : [
	[7699,-2566,-629,-2967,11270,1928,-378,1286,4807],
	1,800,16380
],
"sony:dsc-rx100" : [
	[8651,-2754,-1057,-3464,12207,1373,-568,1398,4434],
	1,800,16620
],
"sony:dsc-rx100m2" : [
	[6596,-2079,-562,-4782,13016,1933,-970,1581,5181],
	1,800,16300
],
"sony:dsc-rx100m3" : [
	[6596,-2079,-562,-4782,13016,1933,-970,1581,5181],
	1,800,16300
],
"sony:dsc-rx100m4" : [
	[6596,-2079,-562,-4782,13016,1933,-970,1581,5181],
	1,800,16300
],
"sony:dsc-rx100m5" : [
	[6596,-2079,-562,-4782,13016,1933,-970,1581,5181],
	1,800,16300
],
"sony:dsc-rx100m5a" : [
	[11176,-4700,-965,-4004,12184,2032,-763,1726,5876],
	1,800,16300
],
"sony:dsc-rx100m6" : [
	[7325,-2321,-596,-3494,11674,2055,-668,1562,5031],
	1,800,16300
],
"sony:dsc-rx100m7" : [
	[10315,-4390,-937,-4859,12734,2365,-734,1537,5997],
	1,800,16300
],
"sony:dsc-rx1r" : [
	[6344,-1612,-462,-4863,12477,2681,-865,1786,6899],
	1,512,33192
],
"sony:dsc-rx1rm2" : [
	[6629,-1900,-483,-4618,12349,2550,-622,1381,6514],
	1,512,16300
],
"sony:dslr-a100" : [
	[9437,-2811,-774,-8405,16215,2290,-710,596,7181],
	2,0,4095
],
"sony:dslr-a200" : [
	[9847,-3091,-928,-8485,16345,2225,-715,595,7103],
	1,0,4095
],
"sony:dslr-a230" : [
	[9847,-3091,-928,-8485,16345,2225,-715,595,7103],
	1,0,4095
],
"sony:dslr-a290" : [
	[6038,-1484,-579,-9145,16746,2512,-875,746,7218],
	1,0,4095
],
"sony:dslr-a300" : [
	[9847,-3091,-928,-8485,16345,2225,-715,595,7103],
	1,0,4095
],
"sony:dslr-a330" : [
	[9847,-3091,-929,-8485,16346,2225,-714,595,7103],
	1,0,4095
],
"sony:dslr-a350" : [
	[6038,-1484,-578,-9146,16746,2513,-875,746,7217],
	1,0,4095
],
"sony:dslr-a380" : [
	[6038,-1484,-579,-9145,16746,2512,-875,746,7218],
	1,0,4095
],
"sony:dslr-a390" : [
	[6038,-1484,-579,-9145,16746,2512,-875,746,7218],
	1,0,4095
],
"sony:dslr-a450" : [
	[4950,-580,-103,-5228,12542,3029,-709,1435,7371],
	1,500,16000
],
"sony:dslr-a500" : [
	[6046,-1127,-278,-5574,13076,2786,-691,1419,7625],
	0,500,16600
],
"sony:dslr-a550" : [
	[4950,-580,-103,-5228,12542,3029,-709,1435,7371],
	0,512,16372
],
"sony:dslr-a560" : [
	[4950,-580,-103,-5228,12542,3029,-709,1435,7371],
	0,476,16596
],
"sony:dslr-a580" : [
	[5932,-1492,-411,-4813,12285,2856,-741,1524,6739],
	0,520,16596
],
"sony:dslr-a700" : [
	[5775,-805,-359,-8574,16295,2391,-1943,2341,7249],
	0,520,16383
],
"sony:dslr-a850" : [
	[5413,-1162,-365,-5665,13098,2866,-608,1179,8440],
	0,500,15000
],
"sony:dslr-a900" : [
	[5209,-1072,-397,-8845,16120,2919,-1618,1803,8654],
	1,520,16383
],
"sony:nex-3" : [
	[6549,-1550,-436,-4880,12435,2753,-854,1868,6976],
	1,520,16360
],
"sony:nex-3n" : [
	[6129,-1545,-418,-4930,12490,2743,-977,1693,6615],
	1,520,16596
],
"sony:nex-5" : [
	[6549,-1550,-436,-4880,12435,2753,-854,1868,6976],
	1,520,16383
],
"sony:nex-5n" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,520,16596
],
"sony:nex-5r" : [
	[6129,-1545,-418,-4930,12490,2743,-977,1693,6615],
	1,520,16596
],
"sony:nex-5t" : [
	[6129,-1545,-418,-4930,12490,2743,-977,1693,6615],
	1,512,16300
],
"sony:nex-6" : [
	[6129,-1545,-418,-4930,12490,2743,-977,1693,6615],
	1,520,16596
],
"sony:nex-7" : [
	[5491,-1192,-363,-4951,12342,2948,-911,1722,7192],
	1,512,16300
],
"sony:nex-c3" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,520,16596
],
"sony:nex-f3" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,520,16360
],
"sony:ilce-3000" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"sony:ilce-3500" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"sony:ilce-5000" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"sony:ilce-5100" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"sony:ilce-6000" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"sony:ilce-6100" : [
	[7657,-2847,-607,-4083,11966,2389,-684,1418,5844],
	1,512,16300
],
"sony:ilce-6300" : [
	[5973,-1695,-419,-3826,11797,2293,-639,1398,5789],
	1,512,16300
],
"sony:ilce-6400" : [
	[7657,-2847,-607,-4083,11966,2389,-684,1418,5844],
	1,512,16383
],
"sony:ilce-6500" : [
	[5973,-1695,-419,-3826,11797,2293,-639,1398,5789],
	1,512,16300
],
"sony:ilce-6600" : [
	[7657,-2847,-607,-4083,11966,2389,-684,1418,5844],
	1,512,16383
],
"sony:ilce-6700" : [
	[6972,-2408,-600,-4330,12101,2515,-388,1277,5847],
	1,512,16383
],
"sony:ilce-1" : [
	[8161,-2947,-739,-4811,12668,2389,-437,1229,6524],
	1,512,16383
],
"sony:ilce-7" : [
	[5271,-712,-347,-6153,13653,2763,-1601,2366,7242],
	1,512,16300
],
"sony:ilce-7m2" : [
	[5271,-712,-347,-6153,13653,2763,-1601,2366,7242],
	1,512,16300
],
"sony:ilce-7m3" : [
	[7374,-2389,-551,-5435,13162,2519,-1006,1795,6552],
	1,512,16300
],
"sony:ilce-7m4" : [
	[7460,-2365,-588,-5687,13442,2474,-624,1156,6584],
	1,512,16383
],
"sony:ilce-7c" : [
	[7374,-2389,-551,-5435,13162,2519,-1006,1795,6552],
	1,512,16383
],
"sony:ilce-7cm2" : [
	[7460,-2365,-588,-5687,13442,2474,-624,1156,6584],
	1,512,16383
],
"sony:ilce-7cr" : [
	[8200,-2976,-719,-4296,12053,2532,-429,1282,5774],
	1,512,16383
],
"sony:ilce-7r" : [
	[4913,-541,-202,-6130,13513,2906,-1564,2151,7183],
	1,512,16300
],
"sony:ilce-7rm2" : [
	[6629,-1900,-483,-4618,12349,2550,-622,1381,6514],
	1,512,16300
],
"sony:ilce-7rm3" : [
	[6640,-1847,-503,-5238,13010,2474,-993,1673,6527],
	1,512,16383
],
"sony:ilce-7rm3a" : [
	[6640,-1847,-503,-5238,13010,2474,-993,1673,6527],
	1,512,16383
],
"sony:ilce-7rm4" : [
	[7662,-2686,-660,-5240,12965,2530,-796,1508,6167],
	1,512,16383
],
"sony:ilce-7rm4a" : [
	[7662,-2686,-660,-5240,12965,2530,-796,1508,6167],
	1,512,16383
],
"sony:ilce-7rm5" : [
	[8200,-2976,-719,-4296,12053,2532,-429,1282,5774],
	1,512,16383
],
"sony:ilce-7s" : [
	[5838,-1430,-246,-3497,11477,2297,-748,1885,5778],
	1,512,16300
],
"sony:ilce-7sm2" : [
	[5838,-1430,-246,-3497,11477,2297,-748,1885,5778],
	1,512,16300
],
"sony:ilce-7sm3" : [
	[6912,-2127,-469,-4470,12175,2587,-398,1478,6492],
	1,512,16383
],
"sony:ilce-9" : [
	[6389,-1703,-378,-4562,12265,2587,-670,1489,6550],
	1,512,16383
],
"sony:ilce-9m2" : [
	[6389,-1703,-378,-4562,12265,2587,-670,1489,6550],
	1,512,16380
],
"sony:ilce-9m3" : [
	[9811,-3908,-752,-3704,11577,2417,-73,950,5980],
	1,512,16383
],
"sony:dsc-rx1" : [
	[6344,-1612,-462,-4863,12477,2681,-865,1786,6899],
	1,520,16628
],
"sony:slt-a33" : [
	[6069,-1221,-366,-5221,12779,2734,-1024,2066,6834],
	1,520,16596
],
"sony:slt-a35" : [
	[5986,-1618,-415,-4557,11820,3120,-681,1404,6971],
	1,545,16596
],
"sony:slt-a37" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,520,16500
],
"sony:slt-a55" : [
	[5932,-1492,-411,-4813,12285,2856,-741,1524,6739],
	1,520,16596
],
"sony:slt-a55v" : [
	[5932,-1492,-411,-4813,12285,2856,-741,1524,6739],
	1,520,16596
],
"sony:slt-a57" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16596
],
"sony:slt-a58" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,520,16596
],
"sony:slt-a65" : [
	[5491,-1192,-363,-4951,12342,2948,-911,1722,7192],
	1,520,16596
],
"sony:slt-a65v" : [
	[5491,-1192,-363,-4951,12342,2948,-911,1722,7192],
	1,520,16596
],
"sony:slt-a77" : [
	[5491,-1192,-363,-4951,12342,2948,-911,1722,7192],
	1,520,16596
],
"sony:slt-a77v" : [
	[5491,-1192,-363,-4951,12342,2948,-911,1722,7192],
	1,520,16596
],
"sony:ilca-77m2" : [
	[5991,-1732,-443,-4100,11989,2381,-704,1467,5992],
	1,512,16300
],
"sony:ilca-68" : [
	[6435,-1903,-536,-4722,12449,2550,-663,1363,6517],
	1,512,16300
],
"sony:ilca-99m2" : [
	[6660,-1918,-471,-4613,12398,2485,-649,1433,6447],
	1,512,16300
],
"sony:slt-a99" : [
	[6344,-1612,-462,-4863,12477,2681,-865,1786,6899],
	1,520,16596
],
"sony:slt-a99v" : [
	[6344,-1612,-462,-4863,12477,2681,-865,1786,6899],
	1,520,16596
],
"sony:zv-1" : [
	[8280,-2987,-703,-3531,11645,2133,-550,1542,5312],
	1,800,16300
],
"sony:zv-e1" : [
	[6912,-2127,-469,-4470,12175,2587,-398,1478,6492],
	1,512,16383
],
"sony:zv-e10" : [
	[6355,-2067,-490,-3653,11542,2400,-406,1258,5506],
	1,512,16383
],
"sony:ilme-fx3" : [
	[6912,-2127,-469,-4470,12175,2587,-398,1478,6492],
	1,512,16383
],
"sony:ilme-fx30" : [
	[6972,-2408,-600,-4330,12101,2515,-388,1277,5847],
	1,512,16380
],
"sinar ag:sinarback evolution 75, sinar p3 / f3" : [
	[16442,-2956,-2422,-2877,12128,750,-1136,6066,4559],
	2,0,16383
],
"fujifilm:finepix s1" : [
	[12297,-4882,-1202,-2106,10691,1623,-88,1312,4790],
	1,200,4095
],
"fujifilm:finepix s6000fd" : [
	[12628,-4887,-1401,-6861,14996,1962,-2198,2782,7091],
	3,0,15872
],
"fujifilm:finepix s100fs" : [
	[11521,-4355,-1065,-6524,13767,3058,-1466,1984,6045],
	3,512,16383
],
"fujifilm:finepix s200exr" : [
	[11401,-4498,-1312,-5088,12751,2613,-838,1568,5941],
	1,519,16250
],
"fujifilm:finepix f550exr" : [
	[13690,-5358,-1474,-3369,11600,1998,-132,1554,4395],
	1,256,3900
],
"fujifilm:finepix f600exr" : [
	[13690,-5358,-1474,-3369,11600,1998,-132,1554,4395],
	1,256,3900
],
"fujifilm:finepix f700" : [
	[10004,-3219,-1201,-7036,15047,2107,-1863,2565,7736],
	3,0,16383
],
"fujifilm:finepix f770exr" : [
	[13690,-5358,-1474,-3369,11600,1998,-132,1554,4395],
	1,256,3900
],
"fujifilm:finepix f900exr" : [
	[12085,-4727,-953,-3257,11489,2002,-511,2046,4592],
	0,256,3900
],
"fujifilm:finepix e550" : [
	[11044,-3888,-1120,-7248,15168,2208,-1531,2277,8069],
	3,0,15875
],
"fujifilm:is-1" : [
	[21461,-10807,-1441,-2332,10599,1999,289,875,7703],
	3,0,15872
],
"fujifilm:finepix s3pro" : [
	[11807,-4612,-1294,-8927,16968,1988,-2120,2741,8006],
	3,0,15872
],
"fujifilm:finepix s5pro" : [
	[12300,-5110,-1304,-9117,17143,1998,-1947,2448,8100],
	3,0,15872
],
"fujifilm:finepix s5600" : [
	[9636,-2804,-988,-7442,15040,2589,-1803,2311,8621],
	3,0,15872
],
"fujifilm:finepix e900" : [
	[9183,-2526,-1078,-7461,15071,2574,-2022,2440,8639],
	3,0,15872
],
"fujifilm:finepixs2pro" : [
	[12492,-4690,-1402,-7033,15423,1647,-1507,2111,7697],
	3,128,4095
],
"fujifilm:finepix s5000" : [
	[8754,-2732,-1019,-7204,15069,2276,-1702,2334,6982],
	3,0,15872
],
"fujifilm:finepix s5200" : [
	[9636,-2804,-988,-7442,15040,2589,-1803,2311,8621],
	3,0,15872
],
"fujifilm:finepix s5500" : [
	[11940,-4431,-1255,-6766,14428,2542,-993,1165,7421],
	1,0,15872
],
"fujifilm:finepix s6500fd" : [
	[12628,-4887,-1401,-6861,14996,1962,-2198,2782,7091],
	3,0,15872
],
"fujifilm:finepix s7000" : [
	[10190,-3506,-1312,-7153,15051,2238,-2003,2399,7505],
	3,0,15869
],
"fujifilm:finepix s9500" : [
	[10491,-3423,-1145,-7385,15027,2538,-1809,2275,8692],
	3,0,15872
],
"fujifilm:finepix s9000" : [
	[10491,-3423,-1145,-7385,15027,2538,-1809,2275,8692],
	3,0,15872
],
"fujifilm:finepix s9600" : [
	[12343,-4515,-1285,-7165,14899,2435,-1895,2496,8800],
	3,0,15872
],
"fujifilm:finepix s9600fd" : [
	[12343,-4515,-1285,-7165,14899,2435,-1895,2496,8800],
	3,0,15872
],
"fujifilm:finepix sl1000" : [
	[11705,-4262,-1107,-2282,10791,1709,-555,1713,4945],
	1,200,4095
],
"fujifilm:finepix hs10 hs11" : [
	[12440,-3954,-1183,-1123,9674,1708,-83,1614,4086],
	0,50,3900
],
"fujifilm:finepix hs20exr" : [
	[13690,-5358,-1474,-3369,11600,1998,-132,1554,4395],
	1,256,3900
],
"fujifilm:finepix hs30exr" : [
	[13690,-5358,-1474,-3369,11600,1998,-132,1554,4395],
	1,258,3900
],
"fujifilm:finepix hs50exr" : [
	[12085,-4727,-953,-3257,11489,2002,-511,2046,4592],
	0,256,3900
],
"fujifilm:finepix x100" : [
	[12161,-4457,-1069,-5034,12874,2400,-795,1724,6904],
	0,254,4000
],
"fujifilm:x10" : [
	[13509,-6199,-1254,-4430,12733,1865,-331,1441,5022],
	0,256,4000
],
"fujifilm:x-a7" : [
	[15055,-7391,-1274,-4062,12071,2238,-610,1217,6147],
	1,1024,16383
],
"fujifilm:x-s1" : [
	[13509,-6199,-1254,-4430,12733,1865,-331,1441,5022],
	0,260,4000
],
"fujifilm:gfx 50s" : [
	[11756,-4754,-874,-3056,11045,2305,-381,1457,6006],
	1,65,16383
],
"fujifilm:gfx 50s" : [
	[11756,-4754,-874,-3056,11045,2305,-381,1457,6006],
	1,65,16383
],
"fujifilm:gfx 50r" : [
	[11756,-4754,-874,-3056,11045,2305,-381,1457,6006],
	1,65,16383
],
"fujifilm:gfx 50r" : [
	[11756,-4754,-874,-3056,11045,2305,-381,1457,6006],
	1,65,16383
],
"fujifilm:gfx50s ii" : [
	[11756,-4754,-874,-3056,11045,2305,-381,1457,6006],
	1,64,16383
],
"fujifilm:gfx50s ii" : [
	[11756,-4754,-874,-3056,11045,2305,-381,1457,6006],
	1,64,16383
],
"fujifilm:gfx 100" : [
	[16212,-8423,-1583,-4336,12583,1937,-195,726,6199],
	1,0,0
],
"fujifilm:gfx 100" : [
	[16212,-8423,-1583,-4336,12583,1937,-195,726,6199],
	1,0,0
],
"fujifilm:gfx100s" : [
	[16212,-8423,-1583,-4336,12583,1937,-195,726,6199],
	1,0,0
],
"fujifilm:gfx100s" : [
	[16212,-8423,-1583,-4336,12583,1937,-195,726,6199],
	1,0,0
],
"fujifilm:gfx100 ii" : [
	[12806,-5779,-1110,-3546,11507,2318,-177,996,5715],
	1,0,0
],
"fujifilm:gfx100 ii" : [
	[12806,-5779,-1110,-3546,11507,2318,-177,996,5715],
	1,0,0
],
"fujifilm:x-pro1" : [
	[10413,-3996,-993,-3721,11640,2361,-733,1540,6011],
	-1,256,4094
],
"fujifilm:x-pro2" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x-pro2" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x-pro3" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-pro3" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x70" : [
	[10450,-4329,-878,-3217,11105,2421,-752,1758,6519],
	-1,1024,16383
],
"fujifilm:xf1" : [
	[13509,-6199,-1254,-4430,12733,1865,-331,1441,5022],
	0,257,4000
],
"fujifilm:xf10" : [
	[11673,-4760,-1041,-3988,12058,2166,-771,1417,5569],
	1,1024,16383
],
"fujifilm:x-e1" : [
	[10413,-3996,-993,-3721,11640,2361,-733,1540,6011],
	-1,255,4094
],
"fujifilm:x20" : [
	[11768,-4971,-1133,-4904,12927,2183,-480,1723,4605],
	-1,257,4094
],
"fujifilm:x30" : [
	[12328,-5256,-1144,-4469,12927,1675,-87,1291,4351],
	-1,257,4094
],
"fujifilm:x100f" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x100f" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x100s" : [
	[10592,-4262,-1008,-3514,11355,2465,-870,2025,6386],
	-1,1024,16383
],
"fujifilm:x100t" : [
	[10592,-4262,-1008,-3514,11355,2465,-870,2025,6386],
	-1,1024,16383
],
"fujifilm:x100v" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x100v" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x100vi" : [
	[11809,-5358,-1141,-4248,12164,2343,-514,1097,5848],
	-1,1023,16383
],
"fujifilm:x100vi" : [
	[11809,-5358,-1141,-4248,12164,2343,-514,1097,5848],
	-1,1023,16383
],
"fujifilm:x-h1" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x-h1" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x-h2" : [
	[11809,-5358,-1141,-4248,12164,2343,-514,1097,5848],
	-1,1020,16383
],
"fujifilm:x-h2" : [
	[11809,-5358,-1141,-4248,12164,2343,-514,1097,5848],
	-1,1020,16383
],
"fujifilm:x-h2s" : [
	[12836,-5909,-1032,-3087,11132,2236,-35,872,5330],
	-1,1024,16383
],
"fujifilm:x-h2s" : [
	[12836,-5909,-1032,-3087,11132,2236,-35,872,5330],
	-1,1024,16383
],
"fujifilm:x-m1" : [
	[10413,-3996,-993,-3721,11640,2361,-733,1540,6011],
	-1,256,4094
],
"fujifilm:x-a1" : [
	[11086,-4555,-839,-3512,11310,2517,-815,1341,5940],
	1,256,4094
],
"fujifilm:x-a2" : [
	[10763,-4560,-917,-3346,11311,2322,-475,1135,5843],
	1,256,4094
],
"fujifilm:x-a3" : [
	[12407,-5222,-1086,-2971,11116,2120,-294,1029,5284],
	1,1024,16383
],
"fujifilm:x-a5" : [
	[11673,-4760,-1041,-3988,12058,2166,-771,1417,5569],
	1,1024,16383
],
"fujifilm:x-a10" : [
	[11540,-4999,-991,-2949,10963,2278,-382,1049,5605],
	1,256,4094
],
"fujifilm:xq1" : [
	[9252,-2704,-1064,-5893,14265,1717,-1101,2341,4349],
	-1,257,4094
],
"fujifilm:xq2" : [
	[9252,-2704,-1064,-5893,14265,1717,-1101,2341,4349],
	-1,257,4094
],
"fujifilm:x-e2" : [
	[8458,-2451,-855,-4597,12447,2407,-1475,2482,6526],
	-1,1024,16383
],
"fujifilm:x-e3" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1023,16383
],
"fujifilm:x-e3" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1023,16383
],
"fujifilm:x-e2s" : [
	[11562,-5118,-961,-3022,11007,2311,-525,1569,6097],
	-1,1024,16383
],
"fujifilm:x-e4" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-e4" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-s10" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-s10" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-s20" : [
	[12836,-5909,-1032,-3087,11132,2236,-35,872,5330],
	-1,1022,16383
],
"fujifilm:x-s20" : [
	[12836,-5909,-1032,-3087,11132,2236,-35,872,5330],
	-1,1022,16383
],
"fujifilm:x-t1" : [
	[8458,-2451,-855,-4597,12447,2407,-1475,2482,6526],
	-1,1024,16383
],
"fujifilm:x-t2" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x-t2" : [
	[11434,-4948,-1210,-3746,12042,1903,-666,1479,5235],
	-1,1024,16383
],
"fujifilm:x-t3" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t3" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t4" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t4" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t5" : [
	[11809,-5358,-1141,-4248,12164,2343,-514,1097,5848],
	-1,1020,16383
],
"fujifilm:x-t5" : [
	[11809,-5358,-1141,-4248,12164,2343,-514,1097,5848],
	-1,1020,16383
],
"fujifilm:x-t10" : [
	[8458,-2451,-855,-4597,12447,2407,-1475,2482,6526],
	-1,1024,16383
],
"fujifilm:x-t20" : [
	[10592,-4262,-1008,-3514,11355,2465,-870,2025,6386],
	-1,1024,16383
],
"fujifilm:x-t20" : [
	[10592,-4262,-1008,-3514,11355,2465,-870,2025,6386],
	-1,1024,16383
],
"fujifilm:x-t30" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t30" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t30 ii" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t30 ii" : [
	[13426,-6334,-1177,-4244,12136,2371,-580,1303,5980],
	-1,1022,16383
],
"fujifilm:x-t100" : [
	[11673,-4760,-1041,-3988,12058,2166,-771,1417,5569],
	1,1024,16383
],
"fujifilm:x-t200" : [
	[15055,-7391,-1274,-4062,12071,2238,-610,1217,6147],
	1,1024,16383
],
"konica minolta:dynax 5d" : [
	[10284,-3283,-1086,-7957,15762,2316,-829,882,6644],
	1,0,4095
],
"konica minolta:maxxum 5d" : [
	[10284,-3283,-1086,-7957,15762,2316,-829,882,6644],
	1,0,4095
],
"konica minolta:alpha 5d" : [
	[10284,-3283,-1086,-7957,15762,2316,-829,882,6644],
	1,0,4095
],
"konica minolta:alpha sweet digital" : [
	[10284,-3283,-1086,-7957,15762,2316,-829,882,6644],
	1,0,4095
],
"konica minolta:dynax 7d" : [
	[10239,-3104,-1099,-8037,15727,2451,-927,925,6871],
	1,0,4095
],
"konica minolta:maxxum 7d" : [
	[10239,-3104,-1099,-8037,15727,2451,-927,925,6871],
	1,0,4095
],
"konica minolta:alpha 7d" : [
	[10239,-3104,-1099,-8037,15727,2451,-927,925,6871],
	1,0,4095
],
"minolta co., ltd.:dimage a1" : [
	[9274,-2547,-1167,-8220,16323,1943,-2273,2720,8340],
	1,0,3965
],
"konica minolta camera, inc.:dimage a2" : [
	[9097,-2726,-1053,-8073,15506,2762,-966,981,7763],
	1,0,3965
],
"konica minolta:dimage a200" : [
	[8560,-2487,-986,-8112,15535,2771,-1209,1324,7743],
	3,0,3965
],
"minolta co., ltd.:dimage 5" : [
	[8983,-2942,-963,-6556,14476,2237,-2426,2887,8014],
	1,0,3965
],
"minolta co., ltd.:dimage 7" : [
	[9144,-2777,-998,-6676,14556,2281,-2470,3019,7744],
	1,0,3965
],
"minolta co., ltd.:dimage 7i" : [
	[10880,-3638,-1186,-6496,14313,2364,-2456,3092,7485],
	1,0,3965
],
"minolta co., ltd.:dimage 7hi" : [
	[11368,-3894,-1242,-6521,14358,2339,-2475,3056,7285],
	1,0,3965
],
"sony:dsc-hx99" : [
	[13076,-5686,-1481,-4027,12851,1251,-167,725,4937],
	1,800,16300
],
"sony:dsc-hx95" : [
	[13076,-5686,-1481,-4027,12851,1251,-167,725,4937],
	1,800,16300
],
"sony:dsc-r1" : [
	[8512,-2641,-694,-8042,15670,2526,-1821,2117,7414],
	2,511,16383
],
"sony:ilce-qx1" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"sony:umc-r10c" : [
	[5991,-1456,-455,-4764,12135,2980,-707,1425,6701],
	1,512,16300
],
"mamiya-op co.,ltd.:mamiya zd" : [
	[7645,2579,-1363,-8689,16717,2015,-3712,5941,5961],
	1,0,4000
],
"creo/leaf:leaf aptus 22(lf3779     )/hasselblad h1" : [
	[8236,1746,-1314,-8251,15953,2428,-3673,5786,5771],
	1,0,16191
],
"leaf:leaf aptus 22(lf10043    )/mamiya 645 afd" : [
	[8236,1746,-1314,-8251,15953,2428,-3673,5786,5771],
	1,0,16191
],
"leaf:credo 40" : [
	[8035,435,-962,-6001,13872,2320,-1159,3065,5434],
	1,0,16383
],
"leaf:credo 60" : [
	[8035,435,-962,-6001,13872,2320,-1159,3065,5434],
	1,0,16383
],
"leaf:credo 80" : [
	[8035,435,-962,-6001,13872,2320,-1159,3065,5434],
	1,0,16383
],
"leaf:leaf aptus-ii 5(li300059   )/mamiya 645 afd" : [
	[1846,7955,-1222,-12994,19563,3596,-2035,3340,5136],
	2,0,15000
],
"phase one a/s:p25+" : [
	[2905,732,-237,-8135,16626,1476,-3038,4253,7517],
	3,0,16383
],
"phase one a/s:p30" : [
	[4516,-245,-37,-7020,14976,2173,-3206,4671,7087],
	2,0,16383
],
"phase one a/s:p45" : [
	[5053,-24,-117,-5685,14077,1703,-2619,4491,5850],
	2,0,16383
],
"phase one a/s:p45+" : [
	[5053,-24,-117,-5685,14077,1703,-2619,4491,5850],
	2,0,16383
],
"phase one a/s:p65+" : [
	[8035,435,-962,-6001,13872,2320,-1159,3065,5434],
	1,0,16383
],
"phase one a/s:iq140" : [
	[8035,435,-962,-6001,13872,2320,-1159,3065,5434],
	1,0,16383
],
"phase one a/s:iq180" : [
	[6294,686,-712,-5435,13417,2211,-1006,2435,5042],
	1,0,16383
],
"phase one a/s:iq250" : [
	[3984,0,0,0,10000,0,0,0,7666],
	1,0,16383
],
"kodak:dcs pro slr/n" : [
	[5494,2393,-232,-6427,13850,2846,-1876,3997,5445],
	2,0,4095
],
"kodak:dcs pro 14n" : [
	[7791,3128,-776,-8588,16458,2039,-2455,4006,6198],
	2,0,3700
],
"kodak:dcs pro 14nx" : [
	[5494,2393,-232,-6427,13850,2846,-1876,3997,5445],
	2,0,3700
],
"kodak:dcs460d         file version 3" : [
	[10592,-2206,-967,-1944,11685,230,2206,670,1273],
	2,7,6664
],
"kodak:dcs520c" : [
	[24542,-10860,-3401,-1490,11370,-297,2858,-605,3225],
	2,176,4095
],
"kodak:dcs560c" : [
	[20482,-7172,-3125,-1033,10410,-285,2542,226,3136],
	2,208,4095
],
"kodak:eosdcs1b        file version 3" : [
	[10592,-2206,-967,-1944,11685,230,2206,670,1273],
	2,19,7638
],
"kodak:eosdcs3c        file version 3" : [
	[9898,-2700,-940,-2478,12219,206,1985,634,1031],
	2,0,7855
],
"kodak:dcs760c" : [
	[16623,-6309,-1411,-4344,13923,323,2285,274,2926],
	2,0,3500
],
"eastman kodak company:kodak p880 zoom digital camera" : [
	[12805,-4662,-1376,-7480,15267,2360,-1626,2194,7904],
	0,0,4095
],
"eastman kodak company:kodak easyshare z980 digital camera" : [
	[11313,-3559,-1101,-3893,11891,2257,-1214,2398,4908],
	1,0,4095
],
"eastman kodak company:kodak easyshare z981 digital camera" : [
	[12729,-4717,-1188,-1367,9187,2582,274,860,4411],
	2,0,4095
],
"eastman kodak company:kodak easyshare z990 digital camera" : [
	[11749,-4048,-1309,-1867,10572,1489,-138,1449,4522],
	0,0,4000
],
"eastman kodak company:kodak easyshare z1015 is digital camera" : [
	[11265,-4286,-992,-4694,12343,2647,-1090,1523,5447],
	0,0,4095
],
"seiko epson corp.:r-d1" : [
	[6827,-1878,-732,-8429,16012,2564,-704,592,7145],
	1,63,4095
],
"seiko epson corp.:r-d1s" : [
	[6827,-1878,-732,-8429,16012,2564,-704,592,7145],
	1,62,4095
],
"seiko epson corp.:r-d1x" : [
	[6828,-1878,-732,-8429,16012,2564,-704,592,7145],
	1,65,4095
],
"hasselblad:hasselblad 500 mech." : [
	[8519,-3260,-280,-5081,13459,1738,-1449,2960,7809],
	1,0,32767
],
"hasselblad:hasselblad cfv-50" : [
	[5656,-659,-346,-3923,12306,1791,-1602,3509,5442],
	1,256,65535
],
"hasselblad:hasselblad h3d" : [
	[3857,452,-46,-6008,14477,1596,-2627,4481,5718],
	1,0,31456
],
"hasselblad:hasselblad h4d-50" : [
	[5656,-659,-346,-3923,12306,1791,-1602,3509,5442],
	1,256,32767
],
"hasselblad:hasselblad h5d-40" : [
	[6159,-1402,-177,-5439,12762,3007,-955,2200,7104],
	1,256,62914
],
"hasselblad:hasselblad h5d-50c" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:hasselblad cfv-50c" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/flash sync" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/swc" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/200" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/500" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/schneider" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/lensctrl s" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/winder cw" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/eld" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/elx" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:cfv-50c/pinhole" : [
	[4932,-835,141,-4878,11868,3437,-1138,1961,7067],
	1,256,62914
],
"hasselblad:flash sync" : [
	[8519,-3260,-280,-5081,13459,1738,-1449,2960,7809],
	1,0,62914
],
"hasselblad:hasselblad x1d" : [
	[5002,-878,111,-4856,11929,3338,-1183,2041,7022],
	1,1028,65535
],
"hasselblad:x1d ii 50c" : [
	[5002,-878,111,-4856,11929,3338,-1183,2041,7022],
	1,256,62914
],
"hasselblad:hasselblad x1d ii 50c" : [
	[5002,-878,111,-4856,11929,3338,-1183,2041,7022],
	1,256,62914
],
"hasselblad:hasselblad x1dm2-50c" : [
	[5002,-878,111,-4856,11929,3338,-1183,2041,7022],
	1,256,62914
],
"hasselblad:hasselblad cfv ii 50c" : [
	[5002,-878,111,-4856,11929,3338,-1183,2041,7022],
	1,256,62914
],
"hasselblad:cfv ii 50c/907x" : [
	[5002,-878,111,-4856,11929,3338,-1183,2041,7022],
	1,256,62914
],
"hasselblad:x2d 100c" : [
	[6468,-1899,-545,-4526,12267,2542,-388,1276,6096],
	1,4267,65535
],
"hasselblad:hasselblad x2d 100c" : [
	[6468,-1899,-545,-4526,12267,2542,-388,1276,6096],
	1,4267,65535
],
"hasselblad:hasselblad cfv 100c" : [
	[6468,-1899,-545,-4526,12267,2542,-388,1276,6096],
	1,4267,65535
],
"hasselblad:cfv 100c/907x" : [
	[6468,-1899,-545,-4526,12267,2542,-388,1276,6096],
	1,4267,65535
]
};
/** A database of LUTs. */

var LUTS = {
	"rgbToCmyk": [
		3,4,17,
		"c0aeabe6090aeeed1113f7ee1012e5eb1111dfe7040bede20002f7e30000f6eb00fff4e70000f3ed00fff1f3fcf7faf7f9f500fff8f50000fcf70000fbf90000fefa0000ddd4b9d40d0eeffe1219ebed151ae9e50d18e4e10005eee70000f5e70001f4e60000f2eb0001eef000ffeef2fbf8fbfbfaf200fff7f70000fcf70000fcfa0000fefa0000e1c9c9c40a00fa030d12e5f7121de3e9141ce5df0012eddf0005f2e40002f1e90001efea0001ecef00fee9f9fdf9fcfdf5f400fffaf70000faf80000fcfa0000fefb0000ecc3dfae06fefdff0c00efff0a13d9f20f1ee1e6091be7de000fede20007efe60004eded0002e9f000fee7fafef8fbfff1f60000faf80000faf90000fefa0000fcfc0000f5bafb8e06fe00000cfdf7ff0205d5fe0513d8f00a19dfe80b19e7e40011eae3000aeae90003e9f10001e4fcf8f9fa00f5f70000f7fa0000fcf90000fdfc0000fdfc0000fdb4ff6f05ff000008fe00ff0300e6ff0007d7fb050fddf40516e0ed0714e4e70710e6e7010ae6f0fe03e1f9f5fef600f6fa0000f8fb0000fcfd0000fcfc0000fdfc00000aafff510200000004000000010000ff0002d7ff0007ddfc010cddf5030fe0f00411e4ee040ee4ee0007e1f6fa02e7fef7ff0000f8ff0000fcff0000fcff0000feff000012abff3800010000000000fe02010000ff01ee00ff01dcfeff06e0fd010adff8010be1f3010ce4f3010ae1f5fe05e0fcfa02f200f8030000fb040000fc010000fe01000014acff2100000000000000ff010200ff020000ffff01dc00fd04e100ff04e1fcff07e0faff08e2f80009e4f9ff06e2fcfc03e0fffa05fb00fa070000fc060000fe04000017acff0e0000000000010000000100ff030100fffe00e800fe02e300ff03e600fc04e1fe0005e2fdfe07e3fcfe05e3fefd04e2fffa01e500fb090000f9090000fe0700001bb1ff04ff0000ff0001000000000000020000000001f3fffe01e300fe03e600fe02e600ff05e400fc03e1fefe03e500fd03e200fc04e400fc05ef00f70b0000fa0800001eb8ff00ffff00000100000000ff0000000000000100f700fd04e5000000e800fe02e800fd03e600fe03e400fe02e600fc04e400fd04e400fc02e600f909f700f80b00001bd4ff0001000000ff000000ff00000000000000fe00f2000000e800ff00ec00fc00ea000000e900fe00e700fe00e600ff00e900fd00e600fd00e500fc02e800f50cff0018f2ff000000000000000000ff000000ff000000ff00f500ff00e700ff00ec00fd00ed00ff00e900fd00e9000000e900fd00e900fd00e900fd00e800fd00e900fd00ee001300ff00ff00000000000000ff00000000000000fe00f800fe00eb000000eb00fd00eb00ff00ec00fc00e900ff00e900fc00ea000000ec00fd00ea00fc00ea00fc00ee001500f10000000000ff00000000000000fd000000ff000000ff00e900fd00ec00ff00eb00fe00eb00fd00e900ff00ea00fd00eb00fe00eb00fc00ea000000ed00f900ed001700e80000000000ff00000001000000fe000000fe000000ff00fa00fe00e400fe00ea00fe00ec00fe00e900fe00e900fd00e900ff00ed00fd00eb00fd00ec00fe00ee0028b288dc0e0af0f71612f7ee1415e5e61417dfe60705ede10000f7e50000f6eb0000f4e800fff1ee00fff1f4f9f4fdf8f9f30000f8f60000fdf70000fcf90000fefa0000cedbbcd40d0ceb001719e8ea1c21eae11116ecde0004eaeb00fef5e400fff3e80000f0ed0000edf000fff0f3f8f5fcfdf9f100fff8f70000fdf80000fcf80000fdfb0000dbcccbc30702f8030f10e4f81520e1e6161ce8dd0516f1dc0003f0e60000efe90000eeeb0000e9f200feebfaf9f5fefdf6f40000faf70000fbf90000fcf90000fefb0000e7c5e0ad04fefd000b00edff0a13d9f2101ee0e5111ce8dd010fede20009f0e60003ebeb0002e8f200fee8fcfaf4fdfff3f70000faf70000faf90000fefa0000fdfc0000f0bbfb8e07ff010109fdf5ff0005d3fc0812daf10b1ae0e90c18e6e20513eae4000be9e70003e7f200fee6fdf4f8fc00f6f70000fafa0000fbfa0000fdfb0000fcfc0000fab4ff6e0400000108ff00000300e5ff0007d8fc060fdcf20515e0ec0814e5e80711e6e80109e4effe03e1f9f6fdf800f8fa0000f7fb0000fcfd0000fcfc0000fefe000007aeff5103000001020000ff02000000ff02d7000007dcfa020cdef6030fe0ef0510e3ed030ee4ee0008e1f6fb01e8fff7ff0000fa000000fcff0000fbfe0000feff000010abff3800010000000100ff010000ff0101ee00fe03dbff0005e0fb000adff8010be1f5020ce4f2010ae2f5ff04e0fcf903f200f9030000fc040000fc000000fe02000012abff210101000000010000010000fe01010000ff01db00fc03e1ff0005e2fcff06e0fa0009e2f9ff09e4f8ff05e1fbfd03e100fb06fb00f9070000fd060000fd03000017adff0f000000ff00010000000100ff010000ffff01e800ff02e301fe03e5fefc04e1ff0105e3fdfe06e2fcfe06e4fefd02e1fffb03e600fb090000f9090000fe06000019b2ff04ff0000ff0101000001ff0000010000ff0102f300fe01e301fd03e6fffe01e600ff05e300fc04e2fffe04e4fffe03e400fc03e300fb04ef00f80b0000f90900001eb7ff0000ff00000100000000010000000000000000f700fe02e500ff01e900fe02e700fd02e500ff04e500fe02e600fc04e400fd03e400fc04e600f807f700f80b00001dd4ff0000000000ff00000000000000fe000000ff00f2000000e800fe00eb00fd00eb000000e900fe00e700fd00e600ff00e800fd00e700fd00e400fe03e900f30bff0019f2ff00ff00000001000000ff000000ff000000ff00f400ff00e800fe00ec00fd00ec000000ea00fd00e9000000e900fd00e900fd00e900fd00e800fc00e800fe00ef001300ff00ff00000000000000ff00000000000000fd00f7000000ec00fe00ea00fe00ec00fd00eb00ff00ea00fe00e900fd00ea00ff00eb00fc00eb00fd00ea00fc00ee001600f100ff000000ff000000ff000000fe000000ff000000fe00e900ff00ec00fd00ea00ff00eb00fd00e900fe00eb00fd00e900ff00ed00fd00ea00ff00ed00fa00ed001700e800ff00000000000000ff000000ff000000fe000000ff00fa00fd00e300ff00ec00fe00ea00fe00eb00fe00e800fe00ea00fe00eb00fe00ec00fc00ec00fe00ee0014bd8cd40d06edfb1a0ff4ee1617e7e81616dee30c00eee30600f6e60200f5e70000f5e90100eff0fb00f1f4f9f300fbf9f10000f9f70000fef70000fcf90000fefb0000bee9bfcf070becff1812e3ef201ceae21618e8e20e00eee10100f4e70000f3e70000eeec0000eef100ffeff6f3f200fdf9f20000faf60000fcf80000fdf80000fdfc0000ced4cdc10203f7020d0de1fa191de1e6181beadc1517f0db0108efe20000f0e800ffeced0000e5f5fff9f0fcf4f300fef7f30000fbf60000fbf90000fefa0000fcfb0000dfc8e1ab02fefe000603e9ff0b11daf4131de0e41219e8de0e13ecdf010beee40002eaea0002e4f600fbeefdf2f20000f7f60000faf80000fbf90000fdfa0000fefb0000ebbefd8e03fefdff0500f1010305d7fb0811dbf20d19e0e80c17e6e30b13e9e2050de6e70003e6f2fbfde8fff3f70000f8f60000fafa0000fcfa0000fcfc0000fefb0000f5b6ff6e0400000104ff00ff0301e3010106d8fb040fdbf20914e2ec0914e4e70510e6e8040ae4effe04e1faf8fcfa00f7fa0000f9fb0000fbfc0000fefd0000fefe000002aeff520100000003000000010100ff0002d4000007defa040cdef6020ee0ef0611e4ed030de3ee0108e2f7fb01e8fef9ff0000f9000000fcff0000fefe0000feff00000aacff3800000000000000ff020100ff0002eb01ff02deff0006defb0009e0f7010be1f4030de4f30209e2f5fe04e1fcfa03f200fa040000fb020000fe020000fe0100000facff22000000ff01010000010100ff0200ff00fc02db00ff02e2feff05e1fd0007e0fa0009e2f8ff08e4f8ff06e1fcfd02e2fffb05fb00fb080000fd060000fe03000014adff0f00010000000000ff01010000000100ffff00e700ff02e300fe03e5fffe04e2fffe05e1fcff07e4fcff05e3fefd03e2fffb03e600fa070000fa090000fe0700001ab2ff040000000001000000ff0000ff010100000001f200fe01e300fe03e600fe02e6fffe04e300fe04e3fffd04e4fffd03e300fc03e300fc05f000f8090000f90900001fb8ff00ffff0000000000000102000000000000ff00f7000000e400fe02e900fe02e700fe03e600fe03e400fe03e600fc03e400fd03e400fc04e600f808f800f80b00001dd2ff0000000000ff00000000000000fe0000000000f100ff00e800fe00eb00ff00ec00fe00e700fe00e800fe00e600fe00e900fd00e600fe00e400fc04e900f60c000018f0ff00ff000000ff00000000000000ff0000000000f400ff00e800fd00eb00ff00ed00fe00e900fe00e900ff00ea00fd00e800fd00e900ff00e900fc00e800fd00ef001300ff0000000000ff00000000000000ff000000fe00f700ff00eb00fe00eb00ff00ec00fd00eb00ff00ea00fc00e800fe00eb00ff00ea00fd00ec00fc00e900fc00ee001500f200ff000000ff00000000000000ff000000fe000000ff00e900fe00eb00fe00eb00fd00ea00ff00ea00fe00eb00fe00ea00fd00eb00fe00eb00fd00ec00fb00ee001700e80000000000ff000000ff000000ff000000ff000000fe00f900fe00e400fe00eb00ff00eb00fd00e900fe00e900fe00ea00fe00ec00fe00ec00fb00eb000000ef0006c793c80903edfd170cf2f41212e3ea1615e1e51202ede20900f6e50500f5e50200efe90200f0f0fe00f3f5f9f400fff9f100fffcf60000fcf80000fef80000fdfb0000b2fac5c70105ebff1309e4f41d15e8e51c17e7e01306eee00800f2e50300efe70200eeec0100edf1fa00f3f9f9f000fffaf20000fbf70000fdf80000fcf90000fefb0000bfe2d1bcfc07fb020907daf81a14dfea1d1aebdf1815eeda0d08efe10500f1e30000e7f1fe00e5f6f8fbf6fcf8ef0000f9f40000fcf70000fcf80000fefa0000fdfb0000d1d0e5a8ff00fb000003e6ff0d0ed9f41619e2e61418e9de1113ebdf0c0debe20407e7eaffffe4f7f7f7f5fff5f00000faf60000faf90000fdf90000fdfb0000fffa0000dec2fe8b0200fc0102ffec000206dafd0a0fdaf10f18e1e80e15e7e30c12e9e3060ce6e70405e3f3f8fcecfef7f60000f9f70000faf90000fefb0000fcfb000000fd0000ecb7ff6d03000001030000010000deff0208dbfb070fdcf30912e0eb0a13e6e8070fe7e8040ae2eeff04e2fbf8fbfb00f9fb0000fbfb0000fbfc0000fffd0000fefd0000f9b2ff5102000001030000000000fc00ff01d5ff0208dffb030bdcf40610e3f0050fe4ec050de5ef0007e0f6fd02e9fff9ff0000fcff0000fcff0000feff0000fefe000005adff380101000000000000000100ff0000e800ff03deff0007dffc0109dff7020be3f3030be3f2010ae2f5ff03e2fdfc04f300fb030000fb030000ff010000ff0100000badff22000000ff00010001010100ff0000faffff01de01fe03e2fe0006e1fcff06e1fa0008e2f70109e4f8ff06e0fdfd02e3fffc06fc00fc060000fc060000ff03000011aeff0f0000000000010000010100ff01010000ff00e500fe02e4fffe04e400fd03e2fe0005e2fcff07e3fcff05e4fefd03e1fffb03e800fb070000fb080000fc0600001bb3ff04ff0000ff0101000100010000010000ffff02f100fe01e300ff02e600fe03e6fffc04e2ff0002e3fffd04e400fe05e400fb03e300fc04f100f80a0000fb0700001db9ff000000000000000000ff0000000100000001fff600ff03e500fd01e800ff02e700fd03e600fe03e500fe04e500fd02e400fd04e400fb03e700f908f800f80a00001cd1ff00ff00000001000000ff00000000000000ff00ee00fe00ea00fe00eb000000ed00fe00e700fe00e700fe00e600ff00e900fc00e500fe02e500fb03ea00f60c000018efff0000000000ff0000000100000000000000fe00f200fe00e800ff00ec00ff00ee00fd00e800ff00ea00fe00e900fe00e900fe00e900fe00e900fc00e700fc00f0001400ff0000000000ff000000ff000000ff000000ff00f500fe00ec00ff00eb00fe00ec00fc00eb000000e900fd00e900ff00ec00fd00ea00fd00ea00fd00eb00fc00ed001500f3000000000000000000fe000000ff000000fe000000ff00e800fe00eb00fe00ec00fd00e900ff00eb00fd00e900ff00ec00fd00ea00fe00ec00fd00ec00fa00ed001700e90000000000ff00000000000000ff000000fe000000ff00f800ff00e400fe00ec00fe00ea00fe00ea00fd00e800ff00eb00fc00ea00ff00ed00fc00eb00ff00ef00fed49fbb0402eefe0b08e8f71410e5eb1711e4e51500ede40d00f3e40700f2e80600f0e90100edf0fe00f4f9faf200fefcf30000fdf50000fdfa0000fef90000fffa0000a30ad2b8ff07eeff0d05dbf71b11e0ea1e10ebe21602ede20d00f0e40600f1e80400eded0100e9f2fe00f6faf9ee00fffbf40000fcf70000fff80000fff90000fdfb0000aef3d9b1fc07f7ff0405defc180edbee1e13e7e11b11eedd110aefdf0700ede70300e8eeff00e6f6fcfdf8fef8ed0000fbf40000fdf80000fcf8000000f90000fffc0000bedceaa0fc02f9000003e5ff0c0bd7f61813e1e81614eae11412ebe00e0de9e10507e6ea00ffe3f7f8f5f900f9f20000faf60000fdf70000fefa0000fefb0000fffa0000d0caff87ff0000010101e5010306d9fc0a0cdbf21115e1e81114e8e50d10eae4090be6e80305e1f2fbfbeefef8f70000fcf70000fbf90000fefc0000fefb0000fefc0000e2bdff6c02000001010000010002daff0206dcfa080ddcf30b13e2ec0b11e6e8090fe6e80508e3eeff03e1fcfafcfd00fbfa0000fcfc0000fefd0000fffc0000fefe0000f1b5ff5200ff00ff010000010000f6000003d8ff0207dffb050bdef4060fe2ef070ee4ec050ce6ef0208e0f7fb00eafffc000000fdff0000fefe0000fdff0000fffe0000ffb1ff3900000001000000ff00000000ff00e3000004e0fe0006e0fb020ae0f7030ae2f3050ce4f20108e3f5ff05e0fdfb02f500fe040000fe020000fe010000ff01000005aeff230101000000000000010000ffff01f800ff01dd00fe04e3feff04e0fc0107e1f90109e4f80108e3f70005e1fcfd03e300fb04fd00fd070000fe050000000200000db1ff10000000000101000001010000000000fffd01e200ff02e500ff03e5ffff04e2fefd06e1fb0106e5fdff05e3fdfd03e0fffc01ea00fc080000fb070000fd07000018b4ff0400010000000100000000000001010000ff00f0fffe01e100ff02e700fe05e600fd01e3ffff05e3fffe04e4fffd03e300fc03e400fb04f200fa080000fb0900001db9ff00000000000000000000010000000000000000f500fe01e400ff03e900fe01e600fe03e700fd03e400fe03e500fe04e500fc03e400fc03e700f908f900f90900001ccfff000000000000000000fe000000ff000000ff00ec00ff00eb000000ec00fe00eb00fd00e700ff00e800ff00e600fe00e800fe02e600fc02e400fb05ec00f70b000019ecff0000000000ff00000000000000ff000000fe00f000ff00e900fe00ec00ff00ed000000ea00fd00e800fe00e900fe00ea00fe00e800fd00e900fd00e700fc00f2001400ff00ff00000000000000ff000000fe000000ff00f3000000ed00fd00ea00ff00ec00fe00ec00fd00e800ff00eb00fe00eb00fd00e900fe00ec00fc00e900fc00ed001600f500ff00000000000000ff000000ff000000fe000000fe00e600ff00ec00fc00ea00ff00eb00fe00ea00fe00ea00fe00ea00fd00ec00ff00ec00fd00ec00fb00ed001700ea0000000000ff000000fe00000000000000ff000000fe00f700ff00e400fe00ec00fe00ea00fd00e900fe00e900ff00eb00fd00eb00fe00ec00fd00eb00fe00ef00efe6b3a60201ebfe0504e4fb130ce0f01708e2e81900eee61000f1e40b00f1e80500efed0300eaf20000f5f9fcf200fffdf30000fef60000fff80000fefa0000fffa00009d19dfa40104edfe0503defc1308dcf01d0ee4e61903ede21100efe50900f0ea0600ebec0200e9f3fe00f6fdfdef00fffcf40000fff60000fdf9000001f90000fffb0000a004ea9ffe07f3ff0202dcfd1108d8f41d0de3e61c0fece11309ede10c00ece40400e8f00200e7f8fcfaf8fdfbef0000fef50000fdf90000fff70000fefb0000fffa0000afebf693fd04f4010003e1ff0a06daf8170edeec1810e7e3140febe1100ce9e30907e6e9ff02e0f9fbf3fc00fdf20000fcf60000fef80000fef90000fffb0000fffb0000c2d6ff80fe010001ff02e8010103d6fd0d0bdbf31311e1ea1211e9e70f0ee9e30a0ae5e80404e1f4fdfceffefbf60000fcf80000fefa0000fffb0000fffa0000fffd0000d5c5ff6900000001ff0000000003d8010305dbfa090bddf30e12e3ec0c0fe6e8090de7e90608e3f00002e1fbfdfcfd00fbfa0000fffb0000fefd000000fd0000fffd0000e6baff50ff00000001000002ff00f2000004d8ff0305e0f9060cdff5080ee2ef080ee6ed070be4ee0005e0f7fe02ec00fdfe0000ffff0000fefe000000ff000000fe0000f4b4ff39ff00000000010000000000010001e100ff03dffe0106e0fa0309e0f7040ae3f2050be4f20309e3f6ff04e0fdfc02f700ff0300000002000000010000ff010000ffb0ff2300000000ff00000001010001ff01f500fe02dcffff02e4fe0006e1fc0207e1f90108e4f70208e3f80004e2fbfc02e100fc040000ff070000ff0400000203000008b4ff12ffff00ff0001000001000000000000ff0002e101fe02e400fd02e3fe0005e3fd0006e2fcff05e5fbff05e1fdfe03e200fd02ec00fa060000fd080000fe04000017b8ff05ff0000ff0000000000010000010000ffff01ed01fe03e300fe02e600fe02e5ffff03e300fe05e5ffff04e4fefd03e300fc03e200fb04f500fb060000fb0900001cbaff0000010000000000000000000001010000ff00f300ff02e500ff02e800fe02e800fd03e400ff02e500fd04e500fd03e500fd03e400fc04e700f906fb00f90900001bccff0000000000ff0000000100000000000000ff00ec00ff00eb00fe00ec00ff00ea00fe00e800fe00e600ff00e800fe03e600fd02e500fd04e600fa04ed00f80a000018e9ff00000000000000000000000000ff000000ff00ed00fe00ea00fe00ed000100ed00fd00e900fe00e900fe00e900ff00e900fd00e900fd00e800fe00e700fb00f4001400ff00ff000000000000000000000000000000fe00f200fe00ec00fe00ea00ff00ed00fd00eb00ff00e900fe00ea00fe00eb00fd00ea00ff00eb00fc00ea00fb00ed001600f600ff000000ff00000000000000ff000000ff000000fd00e400ff00ed00fe00ea00fd00ea00ff00eb00fd00e900fe00eb000000ed00fc00ea00fd00ec00fc00ed001700ec00ff000000ff00000000000000ff000000fe000000ff00f500fd00e3000000ed00fd00ea00fe00e900fe00ea00fe00ea00fe00eb00fc00ec00ff00ec00fe00ef00e3fad58eff05eafe0300dafd0e00d7f61900dfed1a00ebe81200efe70d00f0e90800ebec0400e9f5ff00f6fbfff10000fff40000fef8000001f70000fff9000001fc00009725f68dfe08f0fe0401d8fd0d02d6f61807deec1a00eae71600eee50c00ede90600eaee0400e9f700fff6fcfdf00000fff5000000f6000000f80000fefa000001fb00009a12ff8a0006ed000101dbfe0c04d7f71608dceb1a0ce9e71708ece30e00eae60800e7ed0200e7fafef9f9fffef00000fef60000fff7000000f9000000f9000000fd0000a5f9ff84fc04f5ff0103dfff0703d8f91209ddf1170ce4e8180cebe50f0be8e40906e5eb0200e1f8fff5fb00fdf4000000f50000fff90000fffa000000fa000000fc0000b5e2ff76fc020000ff02e6010403dafc0a07dcf6120ce0ed130ee7e8120ce9e60a09e5e80504e0f5fdfff0fffef5000000f6000000fb000000fb000000fb000000fb0000c5d0ff62ff010002ff00fe010002d8ff0406ddfb0a0adef40e0de0ed0d0de8ea0c0be6e90607e2f00103e1fdfefcff00fff9000000fc000000fc000000fd000000fd0000dac2ff4e00000001fe000000ff00eb010003ddfe0407e0fa0709def40a0de4f0090ce5ec0609e4f00306e2f9fe01ecfffffe000000ff000001fe000000ff000001fe0000e9b9ff39ffff000000010001fe0000000001db000003e0fd0205e2fa050ae1f6060ae3f4050be5f20307e2f6ff03e1fdfd01f80001030000010200000101000001010000f5b3ff23000000000000000100010001ff01ee00ff02e1ff0003e2feff05e2fb0307e1f80308e5f70206e3f8ff05e1fcfe02e400fc03000000050000020400000103000004b6ff110001000100000000000000ff0001fd01fe01e000fe02e400ff03e4fd0105e3ffff05e2fa0006e5fc0005e2fdfe03e2fffc02ee00fc030000fe0700000105000012bbff0600000000ff0000ff00020000ffff00000002e900ff00e400fe03e7fffe03e500ff04e300ff04e5fefe04e4fefe04e200fc01e300fb03f700fc070000fd0800001abdff0100ff00ff00010001000100ff01000000ff01f100ff01e600fd02e700fe02e700fe03e600ff02e400fd04e500fd03e400fd03e400fc03e700fa06fe00f80700001fcaff0000000000ff000000ff00000000000000ff00eb00ff00ec00fe00ec00ff00e900fe00e700fe02e700fe02e700fe02e600fe04e500fb03e600fb05ef00f90a000019e4ff0000000000ff00000000000000ff00fd00ff00ed000000eb00fe00ee00ff00eb00fd00ea00ff00e900ff00ea00fe00e900fd00e800fe00e700fd00e800fb01f60014ffff0000000000ff000000ff000000000000000000f100fe00ea00fe00ed00fe00ec00ff00eb00fd00e800fe00ea00fe00ec00ff00ea00fd00ea00fb00e900fc00ee001600f8000000000000000000fe000000ff000000ff00fd00ff00e600fd00eb00fe00ea00ff00ec00fd00ea00fe00e9000000ec00fd00ec00fd00eb00fd00eb00fc00ee001700ed0000000000ff000000ff000000fe00000000000000ff00f300fd00e400fe00ec00ff00ea00fe00e900fd00ea00ff00eb00fd00eb00ff00ed00fd00eb00fd00ee00e1ffe4760000f4000300d5fe0700d7f91200daf11700e6ec1500ece90f00edea0900eaee0500e9f70000f5fe01f20000fff4000001f8000001f7000001f9000002fc0000972cff76000800ff0200d0fe07ffd6fa1103daf11700e3eb1600ece71000eaea0900eaef0200e6f80100f8ff01ee000000f6000001f7000001f9000002f8000000fc00009a1cff740006ff000002d7fd0701d7fa1004daf31707e3eb1708e9e50f00e8e90900e6f00200e5fa01f7fbff00f3000002f6000000f7000001f9000000fa000003fc00009f06ff71ff0400ff0102e1fe0503d7fc0b05dbf61508e0ec1409e7e81108e7e50c05e3ed0201e1fa00f6fc0002f3000000f7000001f9000002f9000001fc000001fb0000abf0ff68ff020000fe02efff0303d6fe0904ddf80e08ddf1130be5ea120ae8e80a07e5eb0503e1f600feefff01f5000001f9000003f9000000fb000002fc000001fb0000badbff5aff020001fe01fd000002d9ff0404defc0a08def60e0be2ef0e0ae5ea0c09e6eb0807e3f3ff01dffd00fc000003fb000003fa000001fc000000fc000002ff0000ccc9ff4aff000000ff020001ff00e9000103ddff0405e0f9080ae1f50a0be2f00a0ae6ee0707e4f10305e0f9fd00ee0002fe000005ff000001fe000002fe000002ff0000dcbeff3600000001ff000000ff01fb02ff02dcff0203e3fe0105e0f90508e0f6080ae5f30609e5f20407e3f8fd01e0fefe01fa0004020000030100000402000001ff0000ecb9ff240000000000010001fe0000000001e800ff03e3000003e2fd0104e3fb0307e1f70407e5f70307e4f8ff04e1fdfd02e600fd010000020500000301000003030000febcff120001000100000000ff0000000001f801fe02e100ff01e5fffe03e4fe0005e2fc0205e4fb0106e5fc0003e2fcfc03e100fe02f100fb02000001070000020300000dbfff0500010001000000000001000001000000fe01e400fe01e600ff03e700ff03e4fefe04e4000004e5fefe04e4fefe02e200fd03e300fc03fa00fc030000fe07000018c0ff01010100000001000000000000ff0100ffff00ec00ff01e600ff03ea01fe03e700fc01e4ffff04e5000003e600fc03e500fc02e200fb02e800fb060000fc0500001cc8ff0000000000ff0000000000000000000000ff00eb00ff00eb00fe00eb00ff02ea00fd02e600ff02e700fe03e600fd03e600fd04e700fd02e400fc06f200f80800001ce0ff00ff000000ff00000000000000ff00fb00ff00eb00fe00ec00ff00ef00ff00ec00fe00ea00ff00e800fe00e900fe00e900fe00e800fd00e700fe00e900f905f80016fbff0000000000ff000000ff000000ff000000ff00ec00ff00ec00ff00ec00ff00ef00fd00ea00fd00e9000000ea00fe00eb00fe00ea00fc00ea00fd00e900fc00ed001600fb0000000000ff000000ff000000ff000000fe00f700ff00e900ff00ec00fd00ea00fd00eb000000eb00fe00ea00fe00eb00fd00ec00ff00eb00fc00eb00fc00ef001800ee00ff00000000000000fe000000ff000000fe000000ff00ee00ff00e700fe00ec00fe00ea00ff00ea00fc00e800ff00eb00ff00ed00fd00ec00fe00eb00fd00ef00e1ffe560000000ff0100d9ff0500d8fc0d00d7f51200e0f01400e8ec1000eced0a00e8f10400e6f80200f7ff01f2000003f4000003f8000002f8000002fa000002fb00009b34ff60ff0100fd0200e0000400d4fb0d00d9f71200deef1300e8ec1000e9eb0a00e6f10300e7fb0300f8ff02ee000003f7000002f6000003fa000002fa000001fa00009d24ff5e000600ff0101e5fe0300d6fd0b02d9f61104dcf01406e7eb1100e6ea0a00e5f20300e4fb01f9fb0004f0000003f7000003f8000002fa000003fa000000fb0000a013ff5d010200fe0103f0ff0201d3fe0901daf71005def31107e2ea1006e6ea0b05e3f00300dffa03f6fc0003f6000003f7000004f7000002fb000003fa000001fd0000a8fcff58ff0200ff0001f4ff0101d9ff0805dcfa0a04ddf31108e1ee0f07e7ec0c06e3ed0602e0f7fffef00006f6000004f9000002f9000002fc000005fb000002fc0000b2e7ff4fff01000000030000ff01d9ff0403defd0805def70c09e1f10e08e4ed0c07e4ed0604e2f5ff02e1fe04fb000006fb000003fb000004fb000002fe000003fe0000c1d3ff42ff01000100010001fe01e8ff0102dffe0405dffa0807e1f70b09e2f10908e6f00807e2f20203e1fbfe00ef0005fe000006fe000006fd000002fe000003ff0000d1c6ff3300000000ff010001fe01f7000001df000104e2fd0304e1fa0508e1f60808e4f40608e5f40405e2f8fe01dfff0001fd0005000000060000000401000002ff0000e4c1ff22ff00000000010002ff000001fe00e5ff0003e2000103e5fd0206e1fa0305e2f80407e5f70406e4f9ff03e0fdfc01e900ff010000050200000402000003020000f8c1ff1300010000ff000001ff010000ff00f200fe01e3000104e6000002e4fe0004e3fb0105e3fb0306e5fbfe03e2fdfe01e100fc02f400ff020000020400000304000008c4ff0701000000ff000000000100000001fe01fe00e1fffe02e8000003e700fe03e4ffff03e3fd0004e4feff03e5ffff03e300fc03e500fc01fb00fd0300000005000016c6ff0100000000000000ffff00000000010000ff01e800ff02e701fe02ea01fe02e6ffff03e500fe03e6fffe02e400fd03e400fd02e400fc02eb00fd050000fb0400001bc6ff0000000000000000000000000000000000ff03ec00fd00e700ff01ec00fe01e900fe03e700ff03e500fe03e700fd03e700fd03e500fd03e600fb05f400fc07000019dbff0000000000ff00000000000000ff00f7000000ec00ff00ef00fe00ed00ff00ee00fe00e800fe00e900ff00e800fe00e900fe00e800fd00e600fd04e900fa06fb0017f6ff00ff0000000000000000000000ff00fb000000ed00fe00ec00fd00ef00ff00ed00fe00ea00fe00e900ff00ea00fc00ea00fe00eb00fd00e900fe00ea00fd00ed001500fe00ff00000000000000ff000000ff000000fe00ee00ff00ed00fe00ed00ff00ec00fe00ec00fe00e900fe00eb00ff00ea00fe00ed00fd00ea00fd00ec00fc00ee001700f10000000000ff000000ff000000ff000000fe00fe00fe00ea00fe00ea000000ec00ff00ea00fd00e900fe00ea000000ec00fc00ec00fe00ec00fe00eb00fe00ee00e2ffe84b000000ff0100eaff0400d4fd0700d9f80e00dbf41000e3f01000e7ef0a00e5f40200e5fb04fefb0004f3000006f6000004f8000003f8000005fa000002fb00009f34ff4a010000fe0100f2ff0200d2fe0800d7f90c00daf41000e2ef0f00e5ef0b00e4f40200e3fc04fbfe0006f4000004f6000005f7000003fa000004fa000002fa0000a22cff4a000100fe0003f6fe02ffd3ff0701dafa0d02d9f40f04e0ee0e00e3ef0900e1f30300e4fd05f6fd0006f4000005f6000005f9000004f9000003fb000002fb0000a41bff49000200fd0001f8ff0101d5ff0701dbfb0b03dcf50e03dff00e05e3ee0b03e1f20200ddfc04f7fd0007f6000006f7000003fa000006fa000003fb000003fb0000a706ff46010300ff000200ff0101d6ff0401dbfb0804dcf70d03e0f20d07e3ef0b04e2f00401ddfa02fef20008f6000006fb000005fa000005fa000003fc000003fb0000b0f3ff410001000000030000ff00dffe0302dcfd0603dff90a07dff40c06e3f00a06e4f10703e0f8ff01e1fe04fb00000af9000007fd000003fc000004fd000004fc0000bcdfff39ff00000000020000fe01e9ff0102dfff0304e1fa0705dff80908e3f30a06e4f30805e1f5ff02dffcfe00f2000afd000009fe000004fd000007ff000003fe0000c9d0ff2dff000001ff000000ff01f4000002e1000102e3fd0304e0fa0606e2f70808e3f50505e5f50405e1fbfd01e0ff0100fe0008fe000007ff000006fe000003010000dcc9ff2000010001fe000000ff0100000001e000ff02e5ff0103e3fd0204e3fb0407e3f80505e4f70305e4fb0002dffefd01ec00000000000701000005ff000004020000f1caff13ffff000000010001ff000000fe01ed000002e500ff01e5ff0003e4fd0205e3fc0105e5fa0204e3fc0104e4fefd01e100fd01f600ff000000050300000301000004cbff070000000000000001ff010000fe01f500ff01e701ff02e8ff0002e6fffe03e3fe0103e6fe0003e5ff0004e4fefc02e100fe02e600fc02fe00fe0100000404000011caff01ff0000000001000100010000ff000000ff01e3fffe00ea00ff03e900ff02e600fe03e400fd02e5ffff02e500fe03e500fd02e400fd03ee00fc020000fe03000019caff000000000000000000000000000000fc00fe01ec00ff02e900fe02ea00fe02e900ff02e700ff02e700fd04e700fe02e400fd03e700fd03e600fc04f700fc0500001ad7ff00ff00000000000000ff0000000000f700ff00ea00ff00f100fe00ec00fe00ec000000ea00fd00e700ff00e900fe01e800fe03e700fe03e800fc03e900fa06fd0019f0ff00ff000000ff00000000000000ff00f300ff00f000fe00ed00fe00ef00ff00ee00fe00ea00fd00e800ff00eb00fe00ea00fe00ea00fe00ea00fd00ea00fe00ef001300ff0000000000ff00000000000000ff0000000000e900fe00ed00fe00ed00fe00ed00fe00ed00fe00e800fe00ec00ff00eb00fe00ec00fe00eb00fd00eb00fd00ef001600f300ff00000000000000ff000000ff000000fe00fb00ff00e600fd00ed00ff00ec000000ea00fd00eb00ff00eb00fd00e900fe00ed00ff00ed00fd00eb00fd00ed00e7ffeb38010000fe0000f5ff0100d6000600d9f90a00daf70b00ddf30b00e1f20b00e3f90200e5fd05fdfd0008f2000006f8000006f8000006f8000004fb000003fb0000a633ff37000000fe0000f9ff0200d5ff0500d9fb0900dbf80c00dcf20a00e0f20800e0f80400e3fe06f8000008f5000008f8000004f8000006f9000005fb000004fb0000a52eff37010100fe000200fe0100d4ff0400d8fb0802daf80d01dcf30b00e1f30800ddf7ff00e1fe09f3000009f6000006f8000007f8000006fb000003fb000005fb0000a81fff37000100fe010300ff00ffd8fe0301dafc0801dbf80902dcf40d04e1f20701ddf60200defe06f7fc000af7000007f9000006f9000006fa000004fb000005fc0000ab0fff35ff0000fe010200ff0001dfff0301dbfd0602dbf90903ddf50b03e2f30903e0f50201dbfc02fcf2000af800000bf9000006fc000006fb000005fb000004fc0000affbff3201020000000200ff0002e2ff0101e0fd0402defb0804dff70a02e0f30805e2f30402defb0001e20008fb00000afb000007fc000008fc000006fc000004fe0000b8e9ff2d000000ffff0200010001ecff0002dffe0402e1fd0404dff80805e1f60804e2f40504e2f90001ddfe01fff4000afd00000afc000007fe000006fe000004fd0000c6daff25ff00000000010001ff03f500ff01e1fe0102e1fd0303e2fc0706e1f80505e3f60504e3f80303e0fdfd01e10001ff00000bfd000009fe000005fe000007ff0000d5d4ff1b00010001ff0000000001ff01fe01e0ff0002e4fe0103e5fe0303e2fb0506e3f90303e3f90204e3fcff02dffffd02ef0003fe000008fe000006ff000006000000ead2ff1100010001ff00000000010000ff01e901ff01e4feff02e9ff0104e4fe0203e2fc0205e5fb0202e4fcff04e2fffd00e000ff00fa00010100000700000005000000fcd1ff070001000000000001ff010001ff01f1fffe01e7000001e900ff03e6ff0002e5fe0003e3fd0105e6ffff02e4fffe02e100fc01e700fe01000000020000030100000eceff010000000000010000ff000000ff01f700ff02e701fe01ea00fe01e900ff02e6ffff02e4ff0004e800fe02e400fe01e300fd02e500fe03f200fd020000fe02000018cdff00ff0000000001000000000000fe00f900ff01eb00ff01e900ff02ec00fe02e900ff03e600fe01e500fe04e800ff02e600fd03e600fd02e600fd03fa00fd04000018d2ff000000000000000000ff0000000000f700ff00eb00fe00ef000000ec00fe00eb00fe01e900ff03e800fe01e800ff03e800fd03e700fd03e700fe03ea00fb06000016e9ff000000000000000000ff000000fe00f000ff00ee000000ee00fd00ef00fe00ed000000ec00fe00e900ff00eb00fe00ea00fe00ea00ff00e900fd00e900fd00f3001400ff00ff000000ff00000000000000ff00f900ff00ec00fe00ec00ff00ee00fe00ed00fe00ed000000ea00fd00eb00fe00eb00ff00ec00fd00eb00fe00eb00fe00ef001400f600ff00000000000000ff00000000000000ff00f700ff00e600ff00ed00fe00ed00fe00ea00fd00eb00ff00ea00fe00ec00fe00eb00fd00ed00ff00eb00fc00ed00eaffee26000000fe0100feff0100d6ff0200dafd0600d8f90900dcf70900dcf60500dffb0300e40008f900000bf6000008f9000008f8000006f8000006fc000004fb0000aa31ff2401000000000000fe0000d7ff0200dafd0600d9fb0900daf70900def60400dbfb0200e4ff0af700000af6000008f8000007f9000008fa000005fa000005fa0000ab2eff25010100feff0200fe0102deff01ffd8fd0500d9fb0902daf80900def605ffdbfbfffddfff09f600000df6000009fa000007f9000007f9000005fc000005fb0000ac22ff24010100ff000200fe0001e2fe0100d8ff0500dbfa0801dcf90900ddf50500dcfaff01db0009f8fc000bf700000afa000008fa000005fa000006fb000006fc0000af14ff24000000fe000200ff0001e4ff0101ddff0400dcfb0702dcf80803def70601def90100dafe04fcf2000cf9000009fa000009fb000008fb000006fb000005fe0000b202ff22000100ffff0200ff0001eaff0100ddff0302e0fc0603dcfa0702dff60702e0fa0201dcfcfe00e3000bfb00000cfb00000bfb000007fe000007fb000005fd0000b8f3ff20000100ffff0000ff0002ee010001e0fe0203e2fd0502defb0502e0f80703e1f80204e0fb0000dc0002fef6000dfb000009fd000008fd000008fd000006fe0000c4e6ff1bff000000ff0200ff0001f6010001dfff0002e4fd0402e2fd0304e0f90504e2fa0503e2fbff01defefe00e40007ff000009fb00000afd000007fd000005fe0000d4dfff1500010000ff010000ff01f800ff01e6000102e6fe0102e3fe0204e3fc0404e2fa0304e3fb0202e1fefd01df00ff00f20005fe000009fc000009fe000004ff0000e6dcff0dff00000000010001ff0000000001e400ff02e8ff0102e8ffff02e4fd0203e2fd0304e5fd0102e3fefe02e0fffe01e3000001fc0005fe000006fe000006fe0000f7daff06ff00000001010001ff000000fe01ee00ff02e600ff00e8ffff02e8fe0003e4ff0103e5ff0103e4feff02e300fd02e400fe00e900ff000000030000000400000007d6ff0200000000ffff00ff00010001ff01ee00ff01ed00ff02ea00fe01e8ff0002e700ff03e5ffff02e500ff02e500fd02e400ff02e500fd01f500ff0200000202000011d0ff00000000000001000000000000ff00f400ff01e900ff02ed00fd01eb00ff02e900ff02e600ff02e600fe03e700ff02e700fe02e500fd02e700fe03fd00fd02000016ceff0001010000ffff000000010000ff00f500fe01ed00ff01ee00ff01eb00ff02eb00fe02e900ff01e600ff04e900fd02e800fe02e600fe03e700fd04ee00fd03000015e4ff0001000000ff000000ff00fa000000f200ff00ef00ff00ef00fe00ef00fe00ec00ff00ec00ff00e900fe00eb00ff00eb00fe00e800fe00e900fd00e900fd05f70015fbff0000000000ff00000000000000ff00f300fe00ee00ff00ed00fe00ed00ff00ef00fe00eb00ff00eb00fe00eb00fe00eb00fe00ec00fe00eb00ff00ec00fd00ec001500fb00ff00000000000000ff000000ff000000fe00f000ff00ea000000eb00fe00ed00fe00ec00fe00ea00ff00eb00fd00eb00fe00ec00fd00eb00ff00ed00fc00ed00ecfff115000000ff000000ff0000dcff0300dbff0300d8fb0700dafb0500dafc0200d9fd0100e5000cf600000cf700000bf9000008fa000007fa000007fb000005fb0000ad30ff15000000ff010000ff0000deff0200dcfe0300d8fc0700dafb0500dafb0100d8fe0100e3000bf300000df800000bf9000009fb000006f9000008fb000006fc0000ad2cff1501020000000100fe0001e1ff0200dbff0201dafc0500d9fa05ffdafb02fdd9fe01ffdf000af500000df700000bfa00000afb000008f9000007fc000005fb0000af22ff1501020000000200fe0000e8ff0000d9fe0302dcfd04ffd8fa0600dcfc03ffd9fdfe00d9000af7fe000df800000afb00000bfb000008fb000007fb000006fb0000b118ff14010000ffff0100ffff02e9ff0100ddff0301defe0500dbfc0500dbfa0300dbfcff00da0003fdf20010f800000cfb00000afb000008fc000008fc000006fd0000b407ff14000100ffff0100ff0002edff0101de000200e0fd0402dcfc0301ddfb0401ddfb0000db0000ffe5000dfb00000efc00000afb000008fc000008fc000008ff0000b8f9ff1201010000ff0100ff0003f3000001deff0000e1fd0301e0fd0402defc0502e0fc0000dcfeff01dd0005fef8000dfb00000bfc00000afb000007fd000007fe0000c5f2ff11ff0000ff00010000ff02f2000000e5ff0001e4fe0202e2fe0203defb0502e3fd0201dffdfd01dd000001e7000afc00000afa00000afc000006fe000007fe0000d4eaff0eff0000ffff010001ff01f8fe0001e4000001e6ff0002e5fe0302e2fd0204e3fe0302e1fdff02e1fffe01de0000fef5000afc000009fd000009fd000006fe0000e1e4ff0900000000ff0000000002fc01fe00e7ff0001e8ff0002e8ff0103e3ff0102e3fd0104e4fe0001e2ffff00e000fe02e20002ff000007fd000008fd000007fe0000f0e1ff050000000000010000fe00feffff01eb01ff00e8ffff02ea000102e7ff0103e5ffff01e3ff0002e5fffe01e000fd01e3000002ef0002ff000006fe000006ff0000ffdcff0200000000ff010000ff000000ff01eaffff00ec000002eb00ff02e800ff01e800ff03e4ffff02e700ff01e400fe02e300fe02e600ff01f8000201000004ff00000bd5ff00ff00000000010000ff000000ff01ee00ff01ea00ff01ef00ff02eb000002e900fe01e600ff02e600fe03e800fe02e500fe02e500fe02e800ff010000ff02000013d0ff000000000000010000ffff0000ff01ed000000ef00ff02ed00ff02ee00fe02ec00fe02e7000002e900fe02e600fe03e900ff02e700fd02e600fd03f200fe02000016deff000000000000000000ff00f700ff00f100ff00ef00fe00f100ff00f000fe00eb000000ed00fe00ea00fe00e900ff00ea00fe03e900fe02e700fe02ea00fd04fa0015f5ff00ff000000000000000000f700ff00f300ff00f000fe00f000ff00ef00fe00ed00ff00eb00ff00ec00fd00eb00fe00eb00ff00ec00fe00eb00fe00ea00ff00f0001400fc00ff0000000000000000000000fe00f900ff00f000ff00ec000000ed00fe00eb00fd00ec00fe00eb00ff00ec00fd00e900fe00ed00fd00eb00fe00ed00ff00ee00ebfff40900000000ff0000fe0100e1000100daff0200dbff0300d6fd0300d9fe0200d800ff00e4000ef200000cf900000df900000afc000008fa000009fc000005fb0000b02fff09000000ffff0000ff0000e2ff0200dc000100dafe0400d8fe0100d7fe0000d70003fde3000bf500000ef700000bfa00000dfb000007fb000009fb000006fd0000af2aff08010100ffff0200ff0002e6000100ddff01ffd9ff0300d7fe02fed8fe00fed70000fddf000cf500000ff900000cfa00000cfb000009fc000007fb000006fc0000b021ff09010200ffff0100ff0003e90000ffdcff0201dcff0300d8fe02fedafd00fed700ffffda000af9fd0010f700000dfb00000afb00000afc000007fc000007fc0000b317ff09000100ff000200feff01ed000000dd000101ddff02ffd9fd0300dcfe02ffd900fd00d90005fcf30012f800000dfb00000bfd000009fc000009fc000007fd0000b40cff09000000ff000100ff0002ef000001deff0100e0ff0300ddfe02ffdcfe0201ddffff00d90000ffe5000df900000efc00000cfc00000bfb000007fd000006fc0000bd03ff080001000000010000fe01f0fe0000e2000101e2ff0202e1fe0301dcfe0101dfffffffda00fe01de0009fcf9000dfb00000cfa00000afc000008fc000007fe0000c6faff0700000000ff020000ff00f4ff0102e300ff01e4fe0101e3000203e0fe0201dffeffffdd00ff01de000100e9000afa00000cfc00000afb00000afb000006fe0000d1f4ff07000100ffff0000ff0002f7010001e4ff0001e800ff00e4ff0202e2fe0002e0fe0201e200fe00df00ff03e00003fef7000bfa00000afc000009fc000006fe0000deecff040000000000010000ff00f700ff01ebff0002e7000001e6ff0101e600ff02e2ff0202e3fffe02e100ff02e100fe00e50007fd000008fa000007fd000008fe0000ebe8ff020001000000000000fe00f700ff01ea000001ec000001ea000002e8ff0001e400ff01e3ffff03e400ff00e300fe02e200ff01f20008fd000007fd000006fe0000f8e2ff0000010000ff000000ff01fc010001ec00ff01eb00ff00ebffff01e900ff02e600ff02e5000002e600ff01e500fe02e300fd01e6000200fb0006ff000004ff000005dbff00feff0000000100000001fb00ff01ef00ff00ec00ff01ee00ff02ea00ff02e800ff01e800ff02e600fe02e600ff02e600fe01e500fe03ec0000000000040000000dd6ff0000000000ffff00000001fb00ff01f100ff00ec00ff01ee00ff01ef00fe02ea00ff02e800ff01e600fe02e800ff03e800fe02e800fd02e600ff03f600ff01000014d8ff00ff0000000000fd000000f700fe00f300ff00ef000000f000ff00ef00ff01ee00fe02ec00ff02e900fe01e900fe01e800ff02e900ff04e900fe02ea00fd03fc0015eeff00000000000000fd00ff00f300ff00f100ff00f400ff00ee00fe00f200ff00ee00fe00ec000000eb00fe00eb00fe00ec00fe00eb00ff00eb00fe00ea00ff00f0001200ff0000000000ff00000000000000ff00f100ff00ee00fe00ee000000ef00fe00ed00fe00ec00fe00ea00ff00ec00fd00eb00fe00ec00fe00ec00ff00ec00fd00ef00eafff703ff0000ff000000ff0000e2010000dbff0200da000100d7ff0000d800fe00d50002fde60010f500000df600000ffb00000afc00000afc00000afb000007fc0000ad2eff03000000ff000000000000e4000000dcff0000d9ff0100d6000000d90000fed60001fde3000ff400000ff900000cf900000cfb00000afe000009fb000008fc0000ae2aff02ff0100ff01020000ff01e70000ffdc0000ffda0001ffd7ff00fed8000000d70000fcde000ef7000010f700000efb00000afb00000afd00000afc000007fd0000b021ff02ff000000000200000002ebffffffda000000ddff01ffd80001fed8000000d800fefdda000cf9fd000ff800000efa00000dfd00000bfd000008fb000008fc0000b21aff03ff0000ff00010000ff02eaff0000de000001e10000ffd9ff01ffda0001fed800fd00d90008fcf4000ff8000010fb00000cfc00000bfb000009fd000006fc0000b710ff0300010000ff0100ffff01ebff0001e3000000df000100deff0100db0000ffdb00feffd8000200e8000ffa00000ffa00000cfb00000afb000009fc000008fc0000bc0bff03ff0000ff000100000001ef00ff00e2ff0101e401ff00dffe0100dd000100dd00ffffdb00ff00dd000afefb000ef900000dfb000009fb00000bfc000006fc0000c603ff02ff000000ff0100ff0001f4000001e1010000e6ff0102e300ff00deff0000de00ff01df00ff01dc000200ec000ff900000af900000cfc000009fc000006fc0000d1fcff02ff00000000010000ff01f0000000ebff0000e700ff02e4000002e2ff0001e000ff00df00ff01df00ff02e10008fcfa000cfa00000afb000009fc000009fb0000d8f4ff0100020000ff0000000001f5000001e800ff01e9000002e9000000e3ff0001e300fe01e100ff02e200ffffdf00fe02ea000bfb00000bfa000008fc000007fd0000e6efff00ffff000000010000ff01f500ff01ea000000ec000001e900ff02e6000002e500ff01e4000001e400fe01e200fe02e10002fff7000bfc000008fb000007fd0000f0eaff0000000000ff000000ff00f3000001ef000001ec000001ed00ff00e900ff02e700fe02e4000001e500ff02e500fe02e400ff02e60005fdfe0007fd000006fe0000fbe1ff000001000000000000ff00f600ff01ed00ff01ef00ff01ed000001ec00ff03e9000001e600ff01e700fe01e500ff02e700ff02e500ff03ef0003fd000006fe000004daff00ff000000000100000000f500ff01ef00ff00f000ff01ef000002ee00fe01e900ff01e800ff03e900ff01e800ff04e600fe01e700fe02e7000002fa00030000000cd5ff00000000000001fc00fffff4000001f400ff01f2000000ef00ff01ee00ff02ee00ff01ea00ff03ea00ff02e800fe02e900fe02e800fe02e900ff03ea00ff03000014e6ff000000fd000000f800ff00f400ff00f200ff00f3000000f300fe00ef00ff00ef00fd00ed00ff00ec00fe00eb00ff00ec000000eb00fe00ea00fe01ea00fe03f30014fcff0000000000ff0000000000fb00ff00ef00fe00ed000000f200fe00ed00ff00ee00fe00ed00ff00ea00fe00ec00fe00ed00fe00ea00fe00ec00fe00ed00ff00ef00e7fffa00000000000000fe000000e0000000de000000dd000000d6000000d80000fdd60000fee4000cf5000010f800000df900000dfc00000cfc000009fd000009fd0000ac2dff0000000000000000000000df000000df000000dd0000fed60000fed80000ffd70000fee1000bf600000ff800000ff900000dfc00000bfb00000afe000008fd0000ad29ff0000010000000000000000e00000ffe00000fedd0000ffd7000000d80000fed80000ffdd0009f7000010f700000ffa00000dfc00000bfd00000afc000008fd0000ae22ff0000000000000100000000e00000ffe30000ffdd000001db0000fed70000ffda0000ffdb0006fafa0012f800000efa00000dfb00000bfd00000afc000008fc0000b01bff0000020000000100000000e5000000e10000ffe0000000db0000ffda0000ffda0000ffdb0004fcf1000ff8000011fb00000dfc00000bfb000008fc000008fc0000b514ff00ff010000000100000000e9000000e1000001e10000ffde000000dc000000dc0000ffd9000000e7000ef9000010fa00000dfa00000cfc000009fa000008fc0000bb0eff00ff01000000010000ff01ea000001e3000000e600ff00de000001de0000ffdd0000ffdd000002dd0009fcfb000ff800000dfa00000cfc000009fb000008fc0000c308ff0000000000ff00fe00fe02ea000100ea000001e500ff01e300ff00df000100e0000100df00fe00dc000300ed000ef900000df900000bfc000009fb000009fa0000ca02ff000001000000010000ff01ef000000e7000001e8000000e700ff01e100ff00df000001e0000002e0000001e10007fcfb000ef800000af9000009fb000008fd0000d5faff00ff010000ff0000000101ee00ff00e8000001ed000001e800ff01e400ff00e1000002e300ff01e0000001e1000200ed000cfa00000afa000009fc000007fc0000e0f4ff0000000000ff01fd00ffffef000102ef00ff00eb00ff01eb00ff01e7000001e3000002e600ff02e100ff01e4000000e20004fff9000bfa00000afc000007fb0000e9eeff00000100000000fe00ff01f200ff00ee000001ee00ff01ec000001e800ff01e6000002e600ff02e500ff01e500fe01e200ff03e9000afb000009fc000007fc0000f2e7ff0000000000ff00fc000002f400ff01f100ff00ec000001ee000002ed00ff01e9000001e700fe02e5000002e700ff01e600fe02e40001fff30008fc000007fe0000fbe0ff000000fe000000f900ff01f500ff00f3000101f000ff01ee00ff02ef00ff02ea00ff01ea00ff02e700ff01e800ff02e700ff03e700fe01e80003fffc0006ff000006d9ff00fffffe00ff00f9000101f600ff01f200ff00f3000002f100ff01ee000002ee00fe01e800ff02e900ff03ea00fe01e900ff03e800fe02e8000003ee0001ff000010e1f6000000fd000000fb00ff00f6000000f300ff00f500fe00f2000000f200ff00ee00fe00ed00ff00ec00fe00eb000003eb00fe02ea00fd01e700ff02ea000002f80013f6ff00000000000100fa00ff00f800fe00f100ff00ed00ff00f100ff00f000ff00ed00fe00ed00ff00ec00fe00ec00ff00ed00fd00eb00ff00ec00fe00ec00ff00f000f5fdfd00000100000000ed0000ffe7000000e2000000df000000d90000feda0000fcdc0000fedf0000fafe000af700000dfa00000ffb00000bfc00000afd00000afc0000bb2aff00000100000000ec0000ffe8000000e30000ffdf000000da0000ffda0000fedc0000fde00000fafb0009f800000efa00000efb00000cfc000009fd00000afc0000bc25ff00000000000001ed000000ea0000ffe1000000df000001db0000fedd0000fedb0000fede0000fcf90008f700000efb00000efb00000bfb00000bfd000008fc0000be1fff00000100000000ef000000ea000000e2000000e0000000de0000ffdc0000ffdb0000ffdd0000fdf40006f700000efa00000efc00000cfc00000afb000008fc0000c01bff00000000000001f2000000e9000000e4000000e3000000dc0000ffdc0000ffdd0000ffde000000ec0003f800000ffa00000efb00000bfb00000afc000008fc0000c315ff00000000000000f1000000e8000001e9000000e5000000df000000de000001dd0000fedd0000ffe30000fc00000df900000efa00000dfb000008fb000009fd0000c70eff00000000000001f4000000e8000001eb000001e5000001e20000ffde000000e0000000de000000e00000fef70009f900000cfa00000bf900000bfc000008fa0000cd0bff0000ff00000001f7000001ec000001e8000001e8000000e4000000e0000002e00000ffe0000001e0000000ea0003fb00000cf800000dfa000008fa000008fb0000d405ff00000000000001f60000ffee000001e9000001ec000001e5000001e4000000e0000001e00000ffe1000000e40000fefa0008f900000cfa00000afb000007fb0000dbfeff00000000000000f4000001f0000000ee000001eb000001e8000000e5000002e4000000e2000001e2000002e3000000ec0003fb00000bf9000009f9000009fd0000e0f7ff00000000000000f6000001f2000000ec000001ec000002ed000001e7000000e5000001e4000003e3000001e3000000e50000fef90009fa000008fa000008fc0000e7f2ff00000000000000f6000001f3000001ed000001ef000000ed000001ea000001e8000002e4000001e6000000e3000003e6000001ea0003fb000008fb000008fc0000edecff000000fe000001f7000000f4000000f2000001ee000001ef000001ec000001e7000000e6000002e7000002e7000001e6000001e5000000f70006fc000007fc0000f5e4fd000000fd000001f700ff00f4000001f500ff01f1000002ef000001ec000001eb000001e9000002e9000001e7000002e6000002e8000002ea0002fdfe0006fc0000fddffe00ff00fc000101f8000000f5000001f3000001f300ff00f000ff01ef00ff02ed00ff02e900ff02ea000002ea000002e8000002e8000001e8000001f20004fe000005ddf2000000fc000000fc00ff00f8000000f600fe00f3000000f500ff01f0000001ed00ff02ec00ff01eb00ff03ea00fe01ea000002ea000002e9000002ea000001fb0010f0f7000000fc00ff00f900ff00f7000000f500fe00f200ff00f100ff00f100ff00ee00ff00ec00fe00ed000000ee00fe00eb00ff00eb00ff00ec00fe00ec000000f100"
	],
	
	"cmykToRgb": [  // this was generated from an ICC profile with ICC.js. It does not precisely correspond the Photoshop conversion (could use improvements)
		4,3,10,
		"fefefee5e6e7e9e9eae8e9e9e9eaeaebeaebebebeae9e8e9e7e6e4e0dcdcdcddc5e6e6eae8eaede9e9ebe9eaeceaeaecebebece9e8ebe6e6e6dedcdddedcb7e7e7ede8eaeee9e9ede8eaedeaeaeeebebeee9e9ece5e5e8dedcdedfdba7e8e8efe8e9f0e8eaefe9e9efeaebf0eaebefe9e9eee5e5e9dddddfe0da98e9e7f1e8eaf2e8eaf1e8e9f1eaebf1ebebf1e8e9efe5e6ebdcdcdee1d98ae9e8f3e8eaf4e8e9f3e9eaf3e9ebf3ebebf2e8eaf1e5e5ecdbdce4e2d975eae7f6e8ebf6e7e9f5e9eaf4eaebf5eaecf4e8e9f2e5e6eddadceee3d856ebe7fae7eaf8e8eaf8e8eaf7eaebf6eaecf6e8e9f3e4e6ecd9ddfee5d72eebe700e8eafce7eafbe8eaf9eaecf8eaebf5e8eaf5e4e600d8dc00e6d700ebe700e8eb00e7ea00e8ea00eaeb00eaec00e8e900e4e600d7dd00e3ccefe6e8e9e9ecebe9ebebeaecebeaecebececece9ebeae7e7e5e0dddcd9ccbde6e9ece9ecede9ebede9ecedebecedebecede9ebebe6e7e8e0dddcdccbb1e5eaede9ecf0e9ebeee9eceeeaecefebedeee9eaede6e7e9dfdddddecba2e5eaf0e9ecf1e8ebf0e9ecf0ebecf0eaedf0e9ebeee6e7eadedddddfca96e6e9f1e8edf3e9ebf2e9ecf1eaecf2eaedf1e9ebf0e6e7ebdddddfe0c987e6eaf3e9ecf5e8ecf3e9ecf3eaedf3eaecf3e9ebf1e6e8ecdcdde8e1c871e7eaf5e8ecf6e8ecf6e9ecf4eaedf5eaedf4e9ebf2e5e7eddcddf2e2c855e7eaf9e8ecf8e8ecf7e9ecf7eaedf6ebedf6e8ebf2e5e8eedadd00e4c733e8eafce8ecfce7ecfae9ecf8eaedf8ebeef5e8ebf6e5e800d9dd00e5c600e8ea00e8ed01e8ecffe8ec00eaed00eaed00e9ec00e5e700d8de00e0bce2e6ebeae9eeedeaedeceaedecebeeecebeeedeaeceae7e8e7e0dddbd7beb6e6ecedeaeeefe9edeee9ededebeeeeebeeeeeaecece6e8e8e0dddcd9beabe6ecefe9eef0e9edefeaeef0eaedefeceeefe9ecede6e9eadfdddbdbbda0e6ecf0e9eef2e9edf0e9eef1ebeef1ebeef0e9ecefe6e8eadfdddcdbbd93e6ecf2e9eef4e9edf2e9eef2ebeef2ebeef2e9ecf0e6e9ebdedde3ddbc81e6ecf4e8eef4e9edf4e9eef4ebeef3ebeef4e9edf1e6e9ecdcddebe0bb6ce5ecf6e9eef6e8edf6e9eef5ebeef5eaeff4eaecf2e5e9ecdcdef6e1ba53e5ecf8e9eef9e8eef7eaedf7eaeff6ebeef5e9edf2e5e9f1dbde00e2b935e6ecfbe8eefbe8eef9eaeef9eaeef7ebeff4e8edf8e6e900dadd00e3b909e6ec03e8effee9edfbe8eefbebef00eaef00e9ec00e5ea00dadd00dcadd4e7edeceaf0eee9efedebefedebefeeecf0edeaedece7eae7e0dadbd4b3afe7eeeeeaf0f0e9efefeaefeeebf0efecefefeaeeede6e9e9e0dbdad6b2a7e7eeefe9f0f1eaf0f1eaefefebeff1ebf0f0eaedede6eaeae0dbdad7b19ce6eef1eaf0f3e9f0f2eaeff1ebf0f1ebeff1e9eeefe7eaebdfdbdfd8b08ce7eff3e9f0f4e9eff3eaeff2eaf0f3ecf0f3e9edf0e7eaebdddce7dbb07ae6eef5e9f0f5e9eff4eaeff4eaf0f4ecf0f4e9eef1e6eaecdddcefdcaf68e6eef6e9f0f6e9eff6eaf0f5eaf0f5ecf0f5e9eef2e6eaebdcdcfadeae51e6eef8e9f0f8e8f0f7eaeff7ebf0f6ebf0f6e9eef1e6ebf4dbdc00dfad36e6eefae9f0fbe8f0f9eaf0f8eaf0f6ecf0f4e9eefae5eb00dbdc00e0ac16e6effee9f0fce9f0fae9eff8eaf0feebf000eaef00e5ea00dbdd00d99fc7e7efedeaf2efeaf1eeebf0eeebf1efecf1eeeaefede8ebe8e0dedad2a3aae7f0efeaf1f0eaf1f0eaf1f0ecf1f0ebf1efeaefeee7eae9e1dfd9d3a2a2e6f0f1eaf2f1eaf1f2eaf1f0ecf1f1ebf1f1eaefefe7eaeae0dfdcd4a195e7f0f2eaf2f3e9f1f2eaf1f2ecf1f2ebf1f2eaeff0e7ebebdfdfe3d6a084e6f0f4eaf2f4e9f1f4eaf1f3ebf2f3ecf1f3eaeff1e6ebebdedfebd8a074e6f0f5eaf2f5e9f1f5eaf1f4ebf1f5ecf1f4eaf0f1e6ebecdddff3d99f62e7f0f7e9f2f7e9f1f6eaf1f5ebf2f5ecf1f5e9eff2e7ecebdcdffedb9e4de6f0f9e9f2f8eaf1f7e9f2f7ebf1f6ecf2f6e9eff1e7ecf7dcdf00db9d36e6f1faeaf2fae9f1f9e9f1f7ebf2f7ecf1f3e9f0fce6ec00dcdf00dc9d1be6f1fdeaf1fce9f2f9e9f1f7ebf2fcecf100e9f000e6ec00dbdf00d78fbae7f1eeebf3f0eaf3f0ebf2efecf3f0ecf2efeaf0ede7ebe9e1e8d9d08ea4e7f2f0eaf3f2eaf3f1ebf2f0ecf3f1ecf2f0eaf0efe7ebeae0e8dbd18d9ae7f2f1ebf4f3eaf2f2eaf3f2ecf2f1ecf3f2eaf0efe7ebeadfe8e2d38d8be7f2f3eaf3f4eaf3f3eaf2f2ecf3f3ebf2f2eaf1f1e8ebebdee8e8d48c7ce7f2f4eaf3f5eaf3f4eaf3f4ebf2f3ecf3f4eaf0f1e7ecebdee8efd68b6ee6f3f5eaf3f6eaf3f5eaf2f5ebf3f4ecf3f5eaf0f1e7ecebdde8f8d78b5de7f2f7e9f4f7eaf2f7eaf3f5ebf3f6ecf3f5eaf0f1e7eceddde800d78a4ae7f3f9e9f3f8eaf3f8eaf3f6ebf3f7ecf2f5eaf1f0e6ecfbdde800d88a35e7f2faeaf4fae9f3f9eaf2f7ebf3f6ecf3f4eaf1fde6ed00dce700d9891fe7f3fceaf3fbe9f3f9eaf3f6ebf3fbecf300e9f100e6ed00dde700d479afe8f3efeaf5f1ebf4f0ebf4f0ecf4f1ecf4f0ebf0eee7e9eae0f6dacf789de7f4f1ebf5f2eaf4f2ebf4f1ecf4f2ecf4f1eaf1efe8e9eadff5e0d07890e8f4f3eaf5f3eaf4f3ebf4f2ecf4f2ecf4f2eaf1f0e8e9ebdef5e6d27883e7f3f3eaf5f4eaf5f4ebf4f3ecf4f4ecf4f2eaf1f1e7eaecdef4ecd37774e7f4f5eaf5f5eaf4f5ebf5f4ecf4f4ebf4f4ebf1f1e7ebecddf3f4d47766e7f4f6ebf5f6e9f4f6ebf4f5ebf5f5ecf3f5ebf2f1e7ebebddf3fdd47757e7f4f8ebf5f7e9f4f6ebf4f7ebf4f5ecf4f5eaf2f2e7ecf0ddf201d67646e7f4f8eaf5f9e9f5f8ebf4f7ebf4f6ecf4f5eaf2f0e7ecfedcf201d77632e7f4fbeaf5fae9f5f8ebf4f8ebf4f5ecf4f4eaf2ffe6ed00ddf101d7751fe7f5fdeaf5fbe9f5f9ebf4f5ebf4faecf400eaf200e6ed00ddf101d260a1e8f5f1ebf7f2ebf6f1ebf5f1ecf6f2edf4f1eaf0efe8efeadc00ded16093e8f5f2eaf7f3ebf6f2ebf6f3ecf5f2ecf5f2ebf0f0e8eeeadb00e5d26086e8f5f3ebf7f5eaf6f3ebf6f3ecf5f3ecf5f3ebf1f0e7edecdb00ead4607ae7f5f4ebf7f5eaf6f4ebf6f4ecf5f4ecf5f3eaf2f2e8ecebdb00f1d4606de7f5f5ebf7f6eaf6f5ebf6f5ecf6f4ecf4f5eaf2f1e8ecebda00f9d55f60e7f6f6ebf7f7eaf6f6ebf6f6ebf6f5ecf5f5ebf2f1e7ebeddb00ffd55f52e8f6f8eaf7f7eaf6f7ebf6f7ebf6f6ecf5f5ebf2f1e7ebf4db0001d55f42e8f6f9eaf7f9eaf6f8ebf6f7ebf6f6ecf5f5ebf3f1e6ea00db0001d65f31e8f6fbeaf7faeaf7f8eaf6f7ecf5f6ecf6f4eaf200e7eb00dbff01d65f21e8f6fceaf7fbeaf7f9eaf6f6ecf5f8ecf600eaf200e7eb00dbff01d34196e8f7f1ebf9f3ebf7f2ebf7f2edf6f3ecf1f1ebfaf0e800ebd700e3d44188e8f8f3ebf8f4ebf8f3ebf7f3ecf6f3edf3f3ebf7f0e700ecd800e9d4417de8f8f4ebf9f4ebf8f5ebf7f3ecf6f4edf4f3eaf5f1e800ecd800efd54271e7f8f5ebf9f6ebf8f5ebf7f4ecf6f4ecf4f4ebf4f2e800ebd800f6d54365e8f8f6eaf8f6ebf8f6ebf8f5ecf6f5ecf5f5ebf2f2e700ecd900fcd5435ae8f8f6eaf9f8ebf8f6ebf7f6ecf7f5ecf5f5eaf1f2e800f1d800ffd6434de8f9f8eaf8f8ebf8f7ebf8f7ebf7f6edf5f5eaf0f0e700f9d90001d6433fe8f9f9eaf9f9ebf8f8ebf8f7ebf7f6edf5f4eaf1f5e7fe00d90001d64430e8f8faeaf9faebf9f9eaf7f7ecf7f6edf6f5eaf100e6fd00da0001d64422e8f9fceaf9fbebf8f9eaf8f6ecf7f7ecf600ebf100e6fc00da0001d3008ae800f3ec00f4eb00f3eb00f3ed00f3ed00f2eb00f1e700ebd400e8d7017ee8fff4eb00f4eb00f4eb00f4ed00f4ec00f3eb00f1e800ecd500eed60874e8f9f4ebfff6eb00f4eb00f5ec00f4ed00f4eb00f1e800ecd500f4d60e69e8f9f5ebf9f7eb00f5eb00f5ec00f5ed00f4eb00f2e700ecd600fad6125ee8faf7ebf9f6ebfbf7eb00f5ec00f6ec00f4eb00f2e800efd600fed61554e8fbf7ebf9f7eaf9f7ecfef6ec00f6ec00f5eb00f1e700f6d700ffd61849e8fbf8ebfaf8eaf9f8ecfaf6ec00f6ec00f5eb00f1e700fdd70000d61a3ce8fbf9ebfbf9ebfaf8ebf7f7ecfff7ec00f3eb00f8e60000d80001d61b2fe8fcfaebfcfaebfaf9ebf7f7ecfcf6ec00f6ea0000e70000d80001d61c23e8fdfcebfcfbebfaf9ebf8f6ecf9f6ec0000ea0000e70000d80001c7f2fbeae7e7ecebebebeae9ecebeaedebebeeeceaebe9e9e9e6e5e1ddddc6d4c3e9e8eaecebedebeaebecebececebecedecedebe9eae8e6e7e0dedecad2b5e9e9edebebeeebeaeeecebedecebeeedeceeebeaece7e6e8dfdddfccd2a6e9e8efebebf0ebebefecebefecebf0ececefebeaeee7e6eadededfcfd097e8e9f1ebebf2ebebf1ebebf1ecebf1edecf1eaeaefe7e7ecdddddfd1d08ae8e8f2ebecf4eaeaf3ebecf3ecebf3edecf2eaebf1e7e6ecdcdee3d3cf78e8e8f5ebecf5eaeaf5ebecf5ececf4ececf4eaeaf2e7e7eddbddedd6cf5ce7e8f8eaecf8eaeaf7ebecf6ececf6ececf6eaeaf3e7e7edd8defbdace3ce7e8fbeaecfaeaebfaeaebf8ececf8ececf7eaebf2e7e7fcd6de00dccd0ee7e903eaebffeaebfdeaebfaecedf9ecec00eaeb00e6e700d6de00cfc1edeaebe9ecedecececebededebededecededececebe9e8e7e6e1deddc5c4bbe9ebececedeeececececededecededededeeecebebe8e8e8e0ddddc7c4afeaebeeebedefececefebedeeededeeededefebecede8e7e9dfdedecac3a1e9ebf0ebedf1ebecf0ecedf0ecedf0edeef0ebebeee8e8ebdfdeddcbc195e9ebf1ebeef3ebecf2ebedf1ecedf2edeef2ebebefe7e8ecdfdedecdc188e8ebf3eceef5eaecf3ebedf3edeef3ecedf3ebecf1e7e8ecdddee7d0c073e8ebf5ebeef6ebecf5ebedf5eceef5ecedf4ebecf2e7e9eddbdef0d3bf5ae8ebf7ebeef8eaecf7ebedf7eceef6eceef6ebecf2e7e8eddadffed5be3de8ecfaeaedfaeaedf9ebedf9ecedf7eceef6ebecf2e7e9fed8df00d7be1ae8ebfeebedfee9edfbebedf9eceef8eceefeebec00e6e900d8de00ccb4e0eaedebedefedeceeececeeeceeeeededefecececebe8e9e7e2dddcc2b8b4eaedededefefebeeeeeceeeeedefeeedeeeeecedece8e9e9e1dcddc5b8a9eaedeeeceff1ebeeefeceeefedeff0edefefebecede8e9eae0ddddc7b79de9edf1eceff2eceef0ebeff1edeef1edeff0ebedefe8e9ebe0dddcc8b693e9edf2eceff3ebeef2ebeff2edeef2edeff2ebedf0e8eaecdedde2cbb582e9edf4ebeff4ebeef4eceff4eceff3edeff3ebedf1e8e9eddddeeacdb46fe8edf5eceff6ebeff5ebeef5eceff5edeff5ebedf2e7eaecdcdef4d0b357e8edf8ebeff7ebeff8ebeef6ecf0f6edeff6ebedf2e7eaeedbde00d1b23de9eef9ebeffaeaeef9ebeff8eceff8edeff5ebeef2e7ea00d9de00d4b220e8edfdebeffbeaeffbebeef9ecf0f6edeffeebed00e6ea00d9df00caa5d2ebefedecf1eeedefedecf0edeef0eeedf0eeeceeece9eae7e2daddc0aeaceaefefedf1efecf0efecf0efedf0efedf0efeceeede9eae9e1dadcc2ada4eaf0f0edf0f1ebf0f0ecf0f0edf0f0eef0f1ebeeeee8ebeae1dadbc4ad9aeaeff1ecf1f3ecf0f1ecf0f2ecf0f1eef0f1ebeef0e8eaebe0dcdec6ab8deaeff2ebf1f4ecf0f3ecf0f3ecf0f3edf0f2eceff0e8eaecdfdce6c8aa7be9eff5ecf1f5ebf0f4ecf0f4ecf0f4edf1f3eceef2e8ebecdddceecba969e9eff6ebf1f6ebf0f6ecf0f5edf1f5ecf0f5eceff2e8ebecdcdcf8cca854e9f0f7ecf1f8ebf0f8ebf0f6edf0f7ecf1f5eceff2e7ebf1dbdd00cfa73ce9effaebf1f9ebf0f9ebf0f8edf1f7ecf1f5ebeef4e8eb00dade00d0a624e9f0fbebf1fbebf0faebf0f8edf1f6ecf0feebef00e7eb00dbde00c799c5ebf0eeedf3efecf1efedf1eeedf2efeef1eeecf0ede9eae9e2e1dcbf9ca6eaf1efedf2f1ecf2f0edf1efedf2f0edf1f0ecefeee9ebeae1e1dbc19b9feaf1f0edf3f2ecf1f1ecf2f1edf1f1edf2f1ecefefe9ebeae0e1dec39b93eaf1f2ecf2f3ecf2f2ecf1f3edf2f2edf1f1ecf0f0e8ebece0e1e2c59a85e9f1f3ecf2f4ecf2f4ecf2f3edf1f4edf2f2ecf0f1e8ebecdfe1eac69975eaf1f5ecf3f5ebf2f5ecf1f4edf2f5edf2f3eceff2e8ececdde1f2c99964e9f1f6ecf2f7ebf2f6ecf2f5edf2f6edf1f5ebf0f2e9ecebdce1fcca9850e9f1f8ecf3f8ebf1f8ecf2f6edf2f7edf2f5ebf0f2e8ecf4dce100cc983be9f1f9ebf2faecf2f8ebf2f8edf2f7edf2f4ebf0f7e8ec00dbe100cd9726e9f1fbecf3fbebf2f9ebf1f8edf3f5edf2feebf000e7ec00dbe100c689b9ebf2efedf4f0edf3f0ecf3efeef3f0eef2efecf1eee9eae9e0ebdac088a2eaf3f0edf4f2ecf3f1edf3f0edf3f1eef2f0ecf1efe9eaeae0ebdcc18899eaf3f1edf4f3ecf3f2ecf3f2eef2f1edf3f2ecf1efe9ebebdeeae1c3878beaf3f3edf4f4ecf3f3ecf3f3eef3f2edf3f3ecf1f0e8ebecdeeae7c5877ceaf3f4ecf4f5ecf3f4ecf3f4edf3f4eef3f3ecf0f1e8ecedddeaedc6866feaf3f5ecf4f6ecf3f5ecf3f5edf4f4eef3f5ebf0f1e9ececdceaf6c8865fe9f3f7edf4f7ebf3f6ecf3f6edf3f5edf3f5ecf1f2e9ececdbeaffc9854deaf3f8ecf4f8ebf4f8ecf3f6edf3f7edf3f5ecf1f1e8edf8dbe900cb8539e9f3faecf4f9ebf3f9ecf3f8edf4f6edf3f4ecf1f9e7ed00dbe900cc8527e9f3fbecf4faebf3f9ecf3f8edf4f5edf3feecf100e7ed00dbe900c574aeebf5efedf5f1edf4f1edf5f0eef4f1eef3f0ecf1eee9e8ebddf9d9c2749ceaf4f1edf6f3edf4f2edf5f1edf4f2eef4f1ecf1efe9e8ebdcf8dfc47490eaf4f3edf6f3ecf4f3edf5f2edf4f3eef4f2ecf1f0e9e9ebdbf7e5c57483eaf4f3edf6f5ecf4f3edf5f4edf4f3eef4f3ecf1f1e8eaecdbf6ebc77375e9f5f5edf5f5ecf5f5edf4f4edf5f4edf4f4ecf1f1e9eaeddaf6f1c87368eaf5f6ecf5f6ecf5f6ecf4f5eef5f5edf4f5ecf1f1e9ebecd9f5fac9735aeaf4f7ecf6f7ecf5f7ecf4f6eef5f6edf4f5ecf2f2e8ebeed9f400cb734ae9f4f8edf6f8ebf4f8ecf5f7eef4f6edf5f5ecf2f1e8ebfbd8f400cc7238eaf5f9ecf5faebf5f8ecf5f8edf4f6eef5f4ecf2fbe7ec00d9f300cc7228eaf5faecf5fbebf5f9ecf5f7edf4f6eef5fdebf200e8ec00d8f300c75da2ebf6f0edf7f3edf6f1eef6f1eef5f2eef4f1ecf0efe9f1ebd800dcc65d94eaf6f2edf7f3edf6f3edf6f2eef6f2edf4f2edf1f0e9efebd700e3c75d88ebf6f3edf7f4ecf7f3edf5f4eef6f3edf5f2edf0f1e9efecd600e8c95d7beaf7f4edf7f6ecf6f4edf6f4edf5f4eef5f3ecf1f1e9eeedd600eeca5d6feaf7f5edf7f6ecf6f5edf6f5edf5f4eef5f4ecf2f2e9edecd600f6ca5d62eaf7f6edf7f7ecf6f6edf6f6edf6f5eef5f5ecf2f2e9ececd500fdcc5d55eaf6f7ecf8f8ecf6f7edf6f6edf6f6eef5f5ecf2f2e8ecf2d50000cd5d46eaf6f8ecf8f9ecf6f8edf6f7edf6f6edf5f5ecf3f1e8ebfed60000cd5d36eaf6faecf8f9ecf6f9edf6f7edf6f6edf5f4ecf3fde8eb00d50000ce5d28eaf6faedf8fbebf6f9ecf6f7eef6f5edf6feecf200e8ec00d5ff00c94096ebf8f2eef8f3edf8f2edf7f2eef5f3eef2f2edfaf0e900ebd200e1cb4089eaf9f3eef8f4ecf8f4eef7f3edf6f3eef3f2edf7f1e900ecd200e7cb417eebf9f4edf8f5ecf8f4edf7f4eef6f4eef4f3ecf5f1e900ecd200edcd4273eaf8f5edf9f5ecf8f5edf7f5eef6f4eef4f4ecf4f2e900ecd200f3cd4367eaf8f6edf9f6ecf8f6edf7f5eef6f6eef5f4ecf2f2e900ecd200facd435ceaf8f7edf9f7ecf8f6edf7f6eef7f6edf5f5edf1f2e800efd200fece4350eaf9f8edf9f8ecf8f7edf7f6edf7f6eef5f5ecf0f1e800f8d300ffce4443ebf8f8ecf9f9ecf8f8edf8f7edf6f6eef6f5ecf0f2e8ff00d30000cf4434eaf8faecf9f9ecf8f9edf8f7edf7f7eef6f3ecf1ffe7fd00d30000d04428eaf9fbecf9faecf8f9edf8f7edf7f5eef5feebf100e8fd00d30000cc0d8bebf7f3edfcf4ed00f3ee00f3ee00f3ee00f3ed00f0e900eccd00e6cf107febf9f4edf8f5edfff4ed00f4ee00f4ee00f3ec00f1e900ecce00eccf1575ebf9f5edf8f5edfaf5ed00f5ee00f4ee00f4ec00f2e900ebce00f2cf186bebfaf5edf8f7edf8f5edfef5ed00f5ee00f5ed00f1e900ecce00f8d01b61eafaf6edf9f7ecf7f6edfbf5ee00f6ee00f5ed00f2e800eecf00fcd01d56eafaf7edfaf8ecf8f6edf7f7ee00f6ee00f5ec00f1e900f5cf00fdd01f4ceafaf7edfaf8ecf9f8edf7f7eefdf6ee00f5ec00f1e800fbd000ffd0203feafbf9edfaf9ecf9f8edf7f7eefbf7ee00f3ec00f6e80000d00000d02133ebfbf9ecfbfaecf9f8edf8f8eef8f6ee00f4eb0000e80000d10000d02128ebfcfbecfbfaecfaf8edf7f8eef7f5ed00feec0000e80000d10000b9e7faede9e8efeceaeeebeaeeeceaefecebf0ecebedeae9eae7e5e1deddb4cbc1edeaebeeecedeeebeceeecebefecedefecededebeae9e7e7e0dedfb8cab3eceaedeeecefeeebededeceeefeceeeeeceeedebece9e7e8dfdee0bbc9a5ebeaeeeeecf1eeecefedecefefecf0eeedefedeaeee8e8eadddee0bfc897ebeaf0eeecf2edecf1edecf1eeecf2eeedf0edebf0e8e7ebdcdfe0c1c78aebeaf2eeecf4ececf3eeecf3edecf2efedf3ecebf0e8e8eddbdee2c4c77aeaeaf5eeecf5ececf5edecf4eeedf4eeecf4ececf2e8e7eed9dfebc7c661ebeaf6edecf8ececf6edecf7ededf6eeedf5ecebf3e8e8eed5dff8cdc544eaeaf9ececfaececf9edecf8ededf8eeedf6ececf3e8e8f7d3df00cfc426ebeafdecedfcececfaececfaededf8eeedf6ecebffe8e800d2e000c0b9ebeeeceaefeeeceeedebefedebefeeecefeeecedeceaebe8e6e1dddeb3beb9ecececefeeeeeeededeeeeedefededefeeededececeae8e8e0dedeb6bdadececeeefeeefededefeeeeeeefeeefeeedefedecedeae9e9dfdedfb9bca0ececefeeeef2ededf0eeeef0eeeef0efeef0ececeeeae8ebdedfdfbbbb93ececf2edeef2eeedf2edeef2eeeef1efeef2ececf0e9e9ebdedfdfbdb988ecedf3edeef4ededf4eeeef3eeeef3eeeef3ecedf1e9e9ecdcdee6c1b975ebedf5edeef5ededf5edeef5eeeef5eeeff4edecf2e8e9edd9dfefc5b95eebecf6edeef8eceef6ededf7eeeff6eeeef5ededf3e8e9edd7dffcc8b844ebecf8edeefaeceef8edeef9edeef7eeeff6ededf2e8e9fad5df00cbb72aeaedfbedeefbeceefaededf9edeff8eeeef6ededffe8ea00d3df00bfaddeedeeebefefeeefefeceeefecf0efedefefedededebebeae7e2dcddb1b3b2edeeeeeff0eeeeefeeeeeeeeeef0efefefeeeeedeceae9e9e1dddeb4b2a7eceeefeff0f0eeeff0edefefefefefefeff0edeeede9e9eae1dddeb6b19ceceef1eff0f1edeff1eeeff1eeeff1eff0f1ededeee9eaebe0dddeb8b091eceef2eef0f3eeeff2edeff3eff0f2eeeff2edeef0e9e9ecdedee1bcaf83ebeef4eef0f4edeff4eeeff3eef0f4eef0f3ededf1e9eaeddcdee9bfae70ebeff5eeeff6edf0f6edeff4eeeff5eef0f5edeef2e9eaeddadef2c2ae5bebeef6edf0f8edeff7edeff6eef0f6eef0f6edeef2e9eaedd8deffc5ad43ebeef8edf0faeceff8edf0f8eeeff7eef0f6edeef2e8ebfcd7de00c7ad2cebeefaedf0fbedeffaeceff9eef0f7eef0f5edee00e8eb00d5de00bda0d1eef0edeff1eeeef1eeeff0edeff1eeeff0eeeeefeceaeae8e3daddb0a9abedf0eeeff2f0eef0efeef1efeff0efeff1efedeeedeaebe9e2dadeb3a9a2ecf0efeff1f2eef1f0eef0f0eef1f0eff0f1edefeeeaeaeae1dbddb5a898ecf0f1eef2f3eef0f1eef1f2eff0f1eef1f2edefefeaeaebe0dcdfb7a68cecf0f3eef2f3edf0f3eef1f3eff1f3eef1f2edeef1eaebecdedce5baa57debf1f4eef1f4eef1f5edf0f4eff1f4eef1f3edeff2eaebecdcddedbda46bebf0f6eef1f6edf1f5eef1f6eef1f5eef1f4edeff2e9ebeddbddf6bfa357ecf0f7edf2f8edf0f7eef1f6eef1f7eef1f5edf0f2e9ebefd9dd00c2a341ecf0f9edf1f9edf1f9edf1f7eef1f7eef1f6edeff2e9ecfed8de00c4a12debf0faedf2faedf1faedf0f9eef2f6eef1f6edef00e8ec00d8de00bb93c4edf2eeeff3f0eff2eeeef2eff0f2efeff2eeedefedebebe9e1e3ddb196a4edf2f0eff3f0eef2f0eef2f0eff2f0eff1f0eef0eeeaebeae0e3dcb3969dedf1f1eef3f2eff3f1eef1f1eef2f1eff2f1eef0efeaebebdfe3ddb59593edf2f2eef3f3eef2f3eef2f2eff2f2eef2f2eef0f0eaebebdde3e2b89585ecf1f4eef3f4eef2f3eef3f4eff2f3eef2f3edf0f1eaebecdce3e9bb9476ecf2f4eef3f6edf2f5eef2f4eff2f4eef2f4edf1f2eaebeddbe3f0bc9366ecf2f6eef3f6eef2f6edf3f6eff2f5eef2f5edf0f2eaececd9e3fabf9353ecf2f7eef3f8edf2f7edf2f7eff3f7eef2f5edf0f2e9ecf2d8e300c29240ebf2f8eef3f9edf2f9edf3f7eff2f7eef2f5edf1f3e9ec00d7e300c3922eecf2f9edf3faedf2faedf2f8eff3f6eef2f7edf100e8ec00d7e300bc84b9edf3eeeff4f1eff4efeff3f0eff3f0eff3efeef1eeebeaeaddeddbb4839fedf4f1eff4f2eef4f0eef3f1eff3f1eff3f1eef1eeeaeaebddeddbb68399ecf4f1eff4f3eef4f2eff3f2eff3f1eff3f2edf1f0eaebebdbece0b9838becf3f3eff5f4eef3f3eef4f3eff3f3eef3f2eef1f1eaebebd9ece6bb827eecf4f4eff4f5eef4f4eef3f4eff4f3eef3f4eef1f1eaebedd7ececbe8270ecf3f5eef5f5eef3f6eef4f4eef3f5eff4f4eef1f2e9ecedd7ebf4bf8261ecf3f6eff4f7edf4f6eef4f6eef3f5eff4f5edf1f3eaececd6ebfdc18150ecf4f7eef4f8edf4f7eef3f7eef4f7eff3f5edf2f2eaecf5d4eb00c4813eebf3f8eef5f9edf3f9eef4f7eef4f7eff3f5edf2f5e9ec00d4eb00c5812eecf3f9edf4faeef4f9edf4f8eef4f6eff3f8edf200e8ec00d5eb00be70adedf5f0eff6f1eff5f1eff4f0eff5f1eff4f0eef1efebe7ead7fbdab9709bedf5f1eff6f3eff5f2eef5f1eff4f2f0f4f1edf1f0ebe8ebd6faddbb7091edf5f3eff6f3eef5f3eff5f2eef4f3f0f4f2edf1f0eae9ecd5f9e3be7084edf5f4eef6f4eef5f4eff5f3eef4f3eff4f3eef2f1eae9edd4f8e9c07077ecf5f4eef6f6eef5f4eff4f5eef5f4eff4f4eef2f1eaeaedd2f7f0c2706aecf5f5eff6f6edf5f6eef4f5eff5f5eff4f5eef2f2e9ebebd2f6f9c3705cedf5f6eef5f8eef5f6edf5f6eff5f6eff4f5edf2f2eaeceed2f5ffc46f4cecf5f8eef6f8eef5f7eef5f7eef5f7eff4f5edf3f1e9ebf9d2f500c56f3cecf5f8eef6faeef5f8eef5f8eef5f6eff4f5edf3f7e9ec00d1f400c76f2decf5faeef6faedf5f9edf5f7eff5f6eff4f9edf300e8ec00d2f400c05ba2eef6f0eff7f3eff6f1eff6f1eff6f2f0f4f1edf0f0ebf2ebd200dbbe5b94edf6f2eff8f3eff6f3eef6f2eff5f2f0f5f3edf0f0eaf1ebd100e2c15b88edf7f3eff7f4eef6f4eef6f3eff6f3f0f4f3edf1f1eaf0ecd000e7c25b7cedf7f4eff7f5eef6f4eef6f4eff6f4eff5f4eef1f1eaefedcf00edc45b70ecf7f5eff7f5eef7f6eef6f4eff5f5eff5f4eef2f2eaeeeccf00f5c45b63ecf7f6eff7f7eef7f6eef6f6eff6f5eff5f5eef1f2e9eeeccf00fcc65b57ecf7f7eef7f7eef7f7eef6f6eff6f6eff5f6edf2f2eaedf1cf00ffc65b49ecf7f7eef7f9eef7f7eef6f7eff6f7eff5f5edf3f1e9ecfcd00000c65b3aedf7f8eef7faedf7f8eef6f8eff6f6eff6f4edf2fae8ed00d1ff00c75b2decf7f9eef7faedf7f9eef6f7eff6f6eef6faedf200e9ed00d1ff00c14097edf8f1f0f9f3eff7f3eff7f2eff5f2f0f1f2eefbf0ea00eccd00e0c3418aedf8f3eff9f4eef7f3eff7f3eff6f3f0f2f3edf8f1ea00ecce00e6c3417fedf9f4eff8f5eff8f4eef7f4eff6f3f0f4f4edf5f1ea00ecce00ecc44274ecf9f4eff8f6eff8f5eef7f5eff6f4eff4f4eef4f2ea00ecce00f2c44368edf8f6eef9f6eef8f6eff7f5eff6f5eff5f5eef2f2e900eccf00f9c4435dedf9f7eef8f7eef8f6eff8f6eff6f6eff5f5edf1f2ea00efcf00fdc54452ecf8f7eef9f8eef8f7eff7f6eff7f7eff5f5edf0f1e900f6d000ffc54445ecf8f8eff9f8edf8f8eff8f7eef7f7f0f5f5edf0f2e9fffed00000c54438edf8f8eef9faeef8f8eef8f8eef7f6eff6f3eef0fde8fe00d10000c6442decf9f9eef9faeef8f8edf8f8eff7f5eff5fbedf100e9fd00d10000c1188cedf7f3f0f6f3effbf3ef00f3ef00f4f000f2ee00f1e900ecce00e5c21980eef9f4eff8f5eef6f4ef00f4ef00f3f000f4ed00f1ea00ecce00ebc31c76edf9f5eff9f5eef6f5effcf5ef00f4ef00f4ee00f2ea00ecce00f0c31f6cedf9f5eff9f7eef7f5eff8f5ef00f5ef00f5ee00f1ea00ecce00f7c32162edfaf6eff9f7eef8f6eef6f5f0fef6ef00f5ee00f2e900eecf00fbc42358ecf9f6effaf8eef8f7eef6f6effcf6f000f5ed00f2ea00f3cf00fdc4244decfaf8effaf8eef8f7eef7f7eff9f6ef00f6ee00f0e900fbd000fec42542edfaf8eefaf8eef9f8eef7f8eff7f6ef00f5ee00f3e90001d000ffc42536edfbf9eefbf9eef9f8eef7f8eff6f6effff3ed00ffe90001d100ffc5262cecfbf9eefafaeefaf9eef8f7eff6f5effdfced0000e90001d100ffa1ddf8f0eae8f2edebf1eceaf1edeaf1ecebf1edebf0ece9ebe7e6dfdfdea4c3bff0ebebf1ededf1ececf0edecf1edecf1ededefebebebe8e7dddfe0a8c2b1f0ebedf1edeff0eceef0ededf0edeef1edeeeeecedebe7e9dde0e0abc0a3efebeff0eef0f0ecf0f0edeff0edf0f1edefeeeceeeae8eadddfe1adc096efebf0f0edf2efedf2f0edf1f0edf1f0eef1eeebefeae9ecdddfe0afbf8aeeebf2f0edf4efedf3f0edf2f0edf3f0eef2eeecf1eae8eddce0e1b1be7deeebf4efedf5efedf4efedf4f0eef5f0edf3eeecf2eae9eedce0eab3bd65edebf6f0eef7eeecf6efedf6f0eef6efeef5eeecf3eae9eedce0f6b5bc4bedecf8efedf9eeedf8efedf8efedf8f0eef6edecf3eae9f3dce100b6bc33edebfaefedfbeeedfaeeedf9efeef8f0eef6edecf7e9e900dde100a4b1e9f0edeaf2efecf1eeecf1eeebf1eeecf1efedefeceaece9e6e0dedea3b7b7f0ededf1efeef0eeedf1eeedf0efedf1eeeeefedecebe9e8dededfa7b6abf0edeef1eff0f0eeeef0eeeff0efeff1efefeeecedebe9e9dddfe0abb59feeedeff1eff1f0eef1f0eff0f0eef0f0eff0efedefeae9eadcdfe0adb493efedf1f0eff2f0eef2efeff2f0eff2f1eef1eeedf0eaeaecdbdfdfb0b388eeedf3f0eff4efeef3f0eff3f0eff3f0eff3eeedf1eaeaeddbdfe5b2b277eeedf5efeff5efeff5efeef4f0eff5f0eff4eeedf2eaeaeddbe0eeb3b161eeedf6efeff7efeff7efeef6f0f0f6efeff5eeedf3eaeaeddbe0fab5b149ededf8efeff9efeef8eeeff8f0eff7f0eff7eeeef2e9eaf6dbe000b6b034ededfaefeffaeeeffaefeef8eff0f8f0eff6eeedf8e9eb00dbe000a6a6ddf0efebf2f0edf1f0edf1efedf1f0edf0f0edf0edebeceae7e0dcdea2aeb0f0efedf1f1eff1efeff0f0eef1f0eef0efefefeeececeae9dfdcdfa6ada5efefeff1f1f1f0f0eff0eff0f0f0eff1f0f0efeeedebeaebdedcdea9ad9befeff0f0f0f2f0f0f1f0eff1f0f0f1f0f0f1efeeefebebebdddddeabab90efeff2f0f0f3f0f0f3eff0f2f0f0f2f1f0f2eeeef0ebeaecdcdee1adaa84efeff3f0f0f5eff0f3f0f0f4f0f0f3f0f0f4eeeff1ebeaeddadee8b1a972eeeff5f0f1f6eff0f5efeff5f0f1f4f0f0f5eeeef2ebebedd9def1b3a85eeeeff6f0f1f7eef0f7f0f0f6eff0f6f0f0f6eeeff2eaebeddadefdb4a848eeeff8eff0f8eff0f9eff0f7f0f1f8eff0f6eeeff1eaebf9dadf00b5a634eeeffaeff1faeef0f9eff0f9f0f0f7eff1f5eeeefaeaec00dadf00a89ad0f0f1edf2f2eef0f1eef1f1eef1f1eef1f1edefefececeae9e1dddea2a3a9f0f1eef1f2f0f0f1eff0f1eff1f1f0f1f1efefefedebeaeae0dddea5a2a0eff1f0f1f2f1f0f1f1f0f1f0f1f1f0f0f1f1eff0eeebeaebdfdddda7a297eff0f1f1f2f3f0f2f1f0f1f2f0f1f1f0f1f2efefefebebecdedddfaaa18ceef1f2f1f2f4eff1f3f0f1f3f0f2f2f0f1f3efeff0ebebeddcdee4ad9f7eeef1f3f0f2f5f0f1f4eff2f4f0f1f4f1f1f4eef0f1ebebeddadeecb09e6deef1f5f0f2f6eff2f6f0f1f5f0f2f5f0f1f4eef0f3ebebedd8dff4b39d5aeef1f6f0f2f8eff1f7eff2f6f0f1f6f0f2f6eeeff2eaeceed9dfffb49c46eef1f8eff2f9eff2f8eff1f8f0f2f7f0f1f5eef0f2eaecfbd9df00b59c34eef1f9eff2faeef1f9eff2f9f0f1f7f0f2f5eef0fbe9ec00dadf00aa8fc3f0f2eef1f4f0f1f3eff0f2eef1f2eff1f2efeff0edecebe9dce5dea790a3f0f3eff1f4f1f0f2f0f0f2f0f1f3f0f1f2f0eff0eeebebebdce5dca9909ceff3f1f1f3f2f0f3f1f0f2f1f0f3f1f1f2f1eff0efebebebdbe5ddab9093eff2f2f1f4f3eff2f3f0f3f2f1f2f2f0f3f2eff0f0ebebecd9e5e1ae8f86eff3f3f0f3f4f0f3f4f0f2f3f0f3f4f0f2f3eff1f1ebebecd8e5e8b08f77eef2f4f1f4f6eff2f4f0f3f5f0f3f4f0f2f4eff1f2ebebedd8e5efb18e68eef3f5f0f3f7eff3f5f0f3f6f0f2f5f0f3f5eff1f2ebececd7e4f9b38e56eef2f7f0f4f7eff2f7eff3f7f0f3f6f0f3f6eff0f2eaedf0d8e400b48d44eef3f8eff3f8eff3f9eff3f7f0f3f7f0f2f6eff1f1e9edfed9e400b48d34eef2f9f0f4f9eef3faeff2f8f0f3f7f0f3f4eef1fdeaed00d9e400ab7fb8f0f4eff1f5f0f1f4f0f0f3f0f1f4f0f1f3efeff0eeeceaead7f0dcac7f9ef0f4f1f1f5f1f0f4f1f0f3f1f1f4f1f0f3f1eff1efeceaead7efdcae7f98eff4f1f0f5f3f0f3f2f1f4f2f0f4f2f1f3f1eef1f0ecebecd7eedeae7f8deff3f2f1f5f4f0f4f3f0f4f3f0f4f3f1f3f3eef1f0ecebecd6eee5b07e7feff4f3f0f5f5f0f4f4f0f4f4f0f3f4f1f4f3eef1f2ececedd6edebb17e71eef4f5f1f4f5eff5f5f0f3f5f0f4f5f1f4f4eef1f2ebecedd7edf3b27d63eef4f5f0f5f7f0f4f6eff4f6f0f4f6f0f4f5eff1f2ebedecd7ecfcb27d52eff4f7f0f5f8eff4f7eff4f7f0f4f6f0f3f6eff2f2eaedf3d8ec00b37d41eef4f8f0f4f9eff5f9eff4f7f0f4f7f0f3f5eff2f2eaed00d8ec00b47d33eef3f9eff5faeff4f9eff4f8f0f4f6f0f4f4eff2ffe9ed00d9ec00ac6dadeff6f0f2f5f1f0f6f1f1f4f0f1f5f1f1f4f0eff1efece8ebd5fcdaae6d9aeff6f2f1f6f2f0f5f2f1f4f1f0f5f2f1f4f1eff1f0ebe9ebd6fbddaf6d92eff5f2f1f7f4f0f5f2f0f5f3f0f4f2f1f4f2eff2f1ebe9ebd6fae3b06d85eff5f3f0f6f4f0f6f4f0f5f4f1f4f3f0f5f3eff1f1ebeaecd6f9e9b06d78eff5f4f0f6f5f0f6f5f0f4f4f0f5f4f1f5f4eff1f2ebebedd6f8efb16d6beef5f5f1f6f6eff5f6f0f5f5f0f5f5f1f5f5eff2f2eaebecd7f7f7b16d5eeff5f6f0f6f7eff5f6f0f5f6f0f5f6f1f5f5eef2f3ebecedd7f6feb26c4feef6f7f0f6f8f0f5f7eff5f7f0f5f7f1f5f5eef2f2eaedf6d8f500b36c3feef5f8f0f7f9eff5f9eff5f7f0f5f7f0f5f5eff2f4eaed00d8f500b36c32eef5f9f0f6faeff6f8eff5f8f0f5f7f0f5f4eff200e9ee00d9f400ac59a2f0f7f1f1f7f2f1f6f1f1f6f2f0f5f1f1f5f1f0eff0ebf4ebd500dbae5994f0f7f2f1f7f4f0f7f2f0f6f2f1f5f3f0f5f2f0eff0ebf3ecd500e1af5988eff7f4f1f7f4f0f7f3f0f6f3f1f6f4f0f4f2eff1f1ecf1ecd500e7b0597deff7f4f0f8f5f0f6f4f0f6f4f1f6f4f0f5f3eff1f2ebf0edd600ecb05a70eff6f5f0f8f6f0f6f5f0f6f5f1f6f5f0f5f4eff2f2ebefecd600f4b15a65eef6f5f1f8f7eff6f6f0f7f5f1f6f6f0f5f5eff1f2ebefedd600fab15a59eff6f6f0f8f7eff6f7f0f7f6f0f6f7f1f5f5eff2f2eaeef1d700feb25a4beef6f7f0f8f8f0f6f8eff7f7f0f6f7f1f5f5eef3f1eaedfad80000b25a3deff6f8f0f8f9eff7f8eff6f8f0f6f7f1f6f4eef2f7eaed00d80000b35931eef7f9f0f8faeff7f8eff6f8f0f6f6f0f6f6eff300e9ed00d9ff00ad4197f0f8f2f1f8f3f0f7f2f1f7f2f1f5f3f1f1f2effbf0eb00ecd500dfaf418aeff8f3f1f9f4f0f7f4f0f7f3f1f6f3f1f2f3eff8f0eb00edd500e5b0427feff8f4f0f9f5f0f7f4f1f7f4f0f6f4f1f4f3eff5f2eb00ecd500ebb04275eff9f4f0f8f6f0f8f5f0f7f4f1f7f5f1f3f4eff4f2ea00ecd600f1b0436aeff8f5f0f9f6f0f8f6f0f7f5f1f7f5f0f4f5eff2f2eb00ecd600f8b1445feef8f6f0f8f7f0f8f6f0f8f6f1f6f6f0f5f5eff1f2eb00efd600fcb14454eef8f7f1f9f7eff8f7f0f7f7f0f7f6f1f5f5eff0f2ea00f5d700feb14447eff8f8f0f9f8eff8f8f0f8f7f0f7f7f1f5f5eff0f1e9fffed800ffb2443beef9f8f0f8f9eff9f8f0f7f8f0f7f7f1f6f3eef0faeafe00d80000b24430eff9f9eff9faf0f8f8eff8f8f0f7f6f0f5f7eff100e9fd00d90000ad208df0f7f3f1f7f3f1f3f3f0fff3f100f3f100f3ef00f1e900ecd700e4af2081eff9f4f1f8f4f0f5f5f1faf3f000f4f100f3ef00f2ea00ecd600eab02277eff9f5f0f9f5f0f6f5f1f6f4f000f5f100f4ef00f1ea00edd600efb0246deff9f5f0f9f7f0f8f5f0f5f5f1fdf5f100f5ef00f2ea00ebd600f6b02663eff9f6f0f9f7f0f8f6f0f6f6f1faf5f000f5ef00f2ea00edd700fbb02759effaf7f0f9f7f0f8f7f0f7f6f1f7f6f000f5ef00f3ea00f1d700fdb1284feefaf7f0faf8f0f8f7f0f7f7f0f5f7f100f5ef00f1e900f9d800feb12944eefaf8f1faf8eff9f8f0f7f7f0f5f7f1fef5ee00f2ea0000d800ffb12939effbf8f0faf9eff9f8f0f8f8f0f5f7f1fcf2ee00fde90001d900ffb22a30eefaf8f0fbfaeff9f8f0f8f8f0f5f5f1fbf9ed0000ea0001d900ff7fd3f6f4ece8f5edebf4edebf3eeeaf4edebf3eeecf1ece9ece9e6eddfde85bcbdf4ebebf4eeedf3eeedf3edecf3eeedf2eeedf1ecebebe8e7ece0e089bab0f3ecedf4eeeff2eeeef3edeef2eeeef3eeeef0ecedebe9e9ebe0e08db9a3f2eceff3eef0f2eef0f2edeff3eef0f2eeeff0edeeeae9ebebe0e190b895f1ecf1f3eef2f2eef1f2edf1f2eff1f2eef1f0ecefeae9eceae1e192b78af1ecf2f3eef4f1eef2f2edf3f2eff3f2eef2efedf1eae9edeae1e195b67df0ecf4f2eef5f2eef4f1eef5f2eef4f1eef4f0edf1eaeaeee9e1e997b568f0ecf6f2eef6f1eef6f1eef6f1eef6f2eff5efedf3eae9eee9e2f499b450f0ecf8f1eff8f1edf8f1eef8f1eff7f1eef6f0edf4e9eaefe9e2009bb43bf0ecfaf0eefaf1eef9f0eef9f1eef8f2eff7efedf2e9eafee9e20085a9e8f4eeeaf5f0ecf3efecf3efebf3efedf3efecf1edeaede9e7e8dfdf8ab1b5f4eeecf3f0eff3eeedf3efedf2efeef3efeef0eeecede9e8e7dfe08eb0a9f2eeeef4f0f0f2efeff2eeeff3f0eff2efeff0ededeceaeae7dfe091af9df2eef0f2f0f1f2eff0f2eff1f3eff0f2eff0f0eeefebeaebe7dfe093ae92f1eef1f3f0f3f2eff1f1eff2f2eff2f2f0f2f0edefebebece7dfe095ad88f1eef3f2f0f4f2eff3f1eff3f2f0f3f2eff3f0eef1ebeaede6e0e497ac79f1eef4f2f0f5f1eff5f1eff4f2f0f5f1f0f4f0eef2ebeaeee6e0ec99ab64f0eef6f2f0f7f1eff6f1f0f6f1eff6f2f0f5efeef3ebebede6e0f89bab4ef0eef8f1f0f8f1eff8f0eff8f2f0f7f1f0f6f0eef3eaebf2e6df009cab3bf0eef9f1f0faf0eff9f1f0f9f1f0f8f1f0f6f0eef2e9eb00e7df008aa1dbf3f0ecf4f1edf4f1edf2f0edf3f0edf3f0edf1eeebedebe8e5dbdf8eaaaef3f0eef4f1eff2f0eef2f0eef3f1eff2f0eef1eeededebe9e4dce091a8a4f2f0eff4f1f0f2f1f0f2f0eff2f0f0f2f0f0f1efeeecebeae4dcdf93a79af2f0f0f3f1f2f2f1f1f2f0f1f2f1f1f2f0f1f0efefeceaebe4dddf95a68ff2f0f2f2f1f3f2f1f3f1f0f2f2f1f2f2f1f2f0eef1ecebece4dde197a684f1eff3f2f2f4f2f0f4f1f1f3f2f0f4f2f1f3f0eff2ebebece4dde899a574f0f0f4f2f1f6f2f1f5f1f0f5f1f1f4f2f1f5f0eff2ebebede4dcf09aa560f1f0f6f1f1f7f1f1f7f1f1f6f2f0f6f1f1f5f0eff3ebecede4dcfb9ca54cf0f0f7f1f1f9f1f0f8f1f1f7f1f1f7f2f1f6efeff3ebecf5e4dc009da43bf0f0f8f1f2faf0f0f9f1f1f9f1f1f7f2f1f6efeff4eaec00e5dc008e99cff3f1edf4f3eef3f2eef2f1eef3f2eef3f1eef1efecedebe9e2e0de929ba8f2f2eef3f3f1f3f1eff2f2eff2f1eff3f2f0f0efededebeae2e0de949ba0f2f1eff3f3f2f2f2f0f2f1f1f2f2f0f2f1f0f1f0efecebebe2e0de969a96f1f2f1f3f2f3f2f2f1f2f2f2f2f2f2f2f1f1f0f0f0ecebebe2e0df979a8cf2f1f2f2f3f4f2f2f3f1f1f3f2f2f3f2f2f2f0f0f1ecebece2e0e499997ef1f2f4f2f2f5f1f2f4f2f2f4f1f2f4f2f2f3f0eff2ececede2e0eb9a986ef1f2f5f2f3f6f1f2f6f1f1f5f2f2f5f1f2f4f0f0f3ececede2e0f39b985cf1f1f6f2f3f8f1f2f6f1f2f7f1f2f6f2f2f5eff0f3ececede2e0fe9d974af0f2f7f1f3f9f1f2f8f1f1f7f1f3f7f2f2f6eff0f2ebecf8e3e0009e973af0f2f8f1f2faf0f2f9f1f2f8f1f2f7f2f2f5eff1f7eaec00e4df00918bc3f3f4eef3f4eff3f3eff3f2eff2f3eff3f2eff1f1ededeae9e0e8de948ba2f2f3f0f4f4f1f2f3f0f2f3f0f2f3f0f3f2f0f0f1eeedebebe0e7dc968b9cf2f3f1f3f4f2f2f3f1f2f3f1f2f3f1f2f2f1f0f1f0edebebe0e7dd988b92f1f2f2f3f4f3f1f4f3f2f3f2f2f2f2f2f3f2f0f1f1edebebe0e7e1998a86f1f3f3f2f4f5f2f3f3f2f3f4f2f3f3f1f3f3f1f1f1ececede0e6e79a8a78f1f3f4f2f4f5f1f3f5f2f3f4f2f3f5f2f3f4f0f1f2ececede0e6ee9b8969f1f3f5f2f4f7f1f3f5f1f3f6f2f4f5f2f3f5f0f1f2ebecede1e6f79c8958f1f3f7f2f4f7f1f3f7f1f3f7f1f3f6f2f3f6f0f2f2ebeceee1e6009d8847f1f3f8f1f4f8f1f4f8f1f3f8f1f3f7f2f3f6f0f1f1eaedfbe2e6009e8839f0f3f8f2f4faf0f3f9f1f4f8f1f3f7f2f3f5f0f1f8eaed00e2e600947bb7f2f4eff3f6f1f3f4f0f2f4f0f3f3f0f2f4eff1f0eeedebeadff1dd977b9df1f4f0f3f5f2f3f5f1f2f4f1f2f3f1f2f4f1f0f1efedebebdff0db987b98f2f4f1f2f5f3f2f4f2f2f4f2f2f4f2f2f4f2f1f1efecebecdff0de997a8df1f5f3f3f5f4f2f4f3f1f4f2f2f4f3f2f4f3f1f1f1ecececdfefe49a7a7ff1f4f4f2f6f5f2f4f4f2f4f4f2f4f4f1f4f3f1f1f1ecededdfeeeb9b7a72f1f4f5f2f5f5f1f5f5f2f4f5f2f4f5f1f4f4f1f2f2ebecede0eef29c7964f1f5f6f2f5f6f1f4f6f1f5f6f2f4f6f1f4f5f1f2f2ebedece0edfb9d7954f0f4f7f2f6f8f1f4f7f1f4f7f2f5f6f1f4f6f0f2f2ecedf1e0ed009e7945f0f4f7f2f5f9f1f5f8f0f4f8f2f5f7f1f4f5f0f2f2ebedfde1ed009e7938f1f4f8f1f5f9f1f5f9f1f4f8f1f4f7f1f4f4f0f3fbeaed00e2ed00966aadf2f6f0f3f6f1f3f5f1f2f5f0f2f5f1f3f4f1f0f1eeede8ebdefedb986a99f2f6f2f3f6f2f2f5f2f2f5f2f2f5f1f2f4f2f1f2efece9ecdefcdc9a6a92f1f6f2f3f6f4f1f5f2f2f6f3f2f4f3f2f5f2f1f1f0eceaecdefbe29a6a85f2f6f4f2f6f4f2f5f4f1f6f3f2f5f3f2f4f4f1f2f1eceaecdefae89b6a78f1f5f5f2f7f5f2f5f4f1f6f5f2f5f4f2f4f4f0f2f2ecebeddff9ee9c6a6cf1f5f5f2f7f6f1f5f6f2f6f5f1f5f5f2f4f5f0f2f2ecececdff8f69c6a5ff1f5f6f2f6f7f1f6f6f2f5f7f1f6f5f2f4f6f0f3f2ececeddff7fd9d6951f1f6f7f2f6f8f1f6f7f1f5f7f1f6f6f2f4f6f0f3f2ebedf4e0f6009e6942f0f6f8f2f6f9f1f6f8f1f5f7f1f6f7f2f4f6f0f3f1eaed00e1f6009f6936f0f6f9f1f6f9f1f6f9f1f5f8f1f6f7f2f4f3f0f3fdeaed00e1f6009857a2f1f7f1f4f7f2f2f7f2f2f6f1f3f5f2f2f4f1f0efefedf6ecdd00da9a5794f1f7f3f3f8f3f2f6f2f2f6f3f2f6f2f2f4f2f0f0f1edf4ecdd00e09b5789f1f7f3f3f8f4f1f7f4f2f6f3f2f5f3f2f5f3f0f0f1edf3ecdd00e69b587df1f7f4f3f7f5f1f7f5f2f6f4f2f6f3f2f5f4f0f1f2edf1ecdd00ec9c5871f1f7f5f2f7f6f1f7f5f2f6f5f2f6f5f2f5f4f0f2f2ecf0edde00f29c5866f1f7f5f2f7f7f2f7f6f1f6f5f2f7f6f2f5f5f0f1f2ecf0edde00f99d585af1f7f7f2f7f7f1f7f6f1f7f7f2f6f6f2f5f5f0f2f3ecefefde00fe9e584df0f7f7f2f7f8f1f7f8f1f7f7f2f6f6f2f6f6f0f2f1ebeef9df00ff9e5840f1f7f8f1f7f8f1f7f9f1f7f7f2f6f7f1f6f5f0f2f4ebee00e000009f5835f0f7f8f2f7faf0f7f8f1f7f8f2f6f7f1f6f3f0f3ffeaed00e10000994198f2f8f1f3f8f3f2f7f3f2f7f2f3f5f2f2f1f2f0fbf0eb00ecde00df9b418bf1f8f3f3f9f4f2f8f3f2f6f3f2f6f3f2f2f3f0f8f1ec00ecdd00e59c4280f1f8f4f2f9f5f2f7f4f2f7f4f2f6f4f2f4f3f0f5f2ec00ecdd00ea9c4376f1f8f4f2f8f6f2f8f5f2f7f4f2f7f5f2f3f4f0f4f2ec00ecdd00f09d436bf0f8f5f2f9f6f2f8f6f2f7f5f2f7f5f1f4f5f1f2f2ec00ecdd00f79d4460f1f8f6f2f8f7f1f8f6f2f8f6f1f6f6f2f5f5f0f1f3ec00edde00fc9d4455f1f8f7f2f9f7f1f8f7f2f7f7f1f7f6f2f5f6f0f0f2eb00f4df00fd9e4449f0f8f8f2f9f8f1f8f7f2f8f8f1f7f6f2f5f6f0f1f1ebfefcdf00ff9e443df1f9f8f1f8f9f1f9f8f2f7f8f1f7f7f2f6f3eff1f8ebfd00e000009f4434f0f9f8f2f9f9f1f8f9f0f7f8f2f8f6f2f5f4eff200ebfc00e000009a258ef2f7f2f3f7f4f2f5f3f2f8f3f200f3f200f3f100f1e800ebe000e49c2582f1f8f4f3f9f4f2f6f4f1f4f4f200f4f200f3f100f2e800ece000e99d2678f1f9f5f2f9f5f2f7f5f1f5f4f2fcf5f200f4f000f1e900ece000ef9d286ef1f9f6f2f9f6f2f8f5f1f5f5f2f9f5f200f4f000f3e900ebe000f59d2964f1f9f6f2faf7f1f8f6f2f6f6f2f6f5f200f5f000f2e900ede000fa9d2b5bf1f9f6f2f9f7f1f9f7f2f6f6f2f5f6f2fff5f000f3e800f0e100fd9e2b51f0faf7f2f9f8f1f9f7f2f7f7f2f5f6f1fdf5f000f2e900f7e100fe9e2c46f0faf7f2faf9f1f8f7f2f8f8f1f5f6f2fbf6f000f2e800fee200ff9e2d3bf1faf8f2faf9f1f8f8f1f8f8f1f5f7f2faf3ef00fae90001e200ff9f2d32f0faf9f2faf9f1f9f8f1f8f8f1f6f6f2f8f6ef0000e80001e300ff58caf4f8ede9f8eeebf7eeeaf6eeebf6efecf5eeebf1edeaefe9e600e0de61b5bcf7edebf7efedf6eeedf5eeecf5eeedf5efedf0edecece9e700e0e067b4aff6ededf6efeff6eeeef4eeeef5efeff4eeeef1edede9eae900e0e16cb2a1f5edeff6eff1f5efeff4eef0f4eff0f4efeff1edeee7e9eb00e2e270b094f4edf1f6eff2f4eff1f4eef1f4eff1f4eff1f0edf0e6eaec00e1e173b08af4edf2f5eff3f4eff3f4eef2f3eff3f4eff3f0eef0e6eaedffe1e276af7ef4edf3f4f0f5f4eef5f3eff4f4eff4f3eff3f0edf2e6ebeefee0e879af6af4eef6f4eff6f3eef6f3eff6f3eff5f3eff6f0eef3e5eaeefee1f27caf54f3edf8f4eff8f2eff8f3eff7f3eff7f3eff6f0eef3e5eaeefde0ff7eaf42f3eef9f3effaf2eef9f3eff8f3eff8f2f0f6f0edf2e5ebfafde00064a6e6f7eeeaf7f1edf6efecf6f0ecf5f0ecf5efedf2eeeaeaeae7fcdedf6bacb4f6efecf6f0eff6f0edf4efeef5f0eef4f0edf2eeede9eae8fbdfe06faaa9f6efeef6f1eff4efeff5f0eff4f0eff4eff0f1eeede9ebeafadee073aa9df5eff0f5f1f1f4eff0f4f0f0f4f0f1f4f0f0f1eeefe9ebebf9dee176a991f4eff1f5f1f3f4f0f2f4eff1f4f0f2f3f0f2f1eff0e9ebecf8dde079a988f4eff2f4f1f4f4f0f3f3f0f4f4f0f3f3f0f3f1eef1e8ebedf8dee37ba87af4eff4f4f1f5f3f0f5f3f0f4f4f0f5f3f1f4f1eef2e8ebeef7ddeb7ea966f3eff6f4f0f7f3f0f6f3f0f6f3f1f5f3f0f6f0eff2e8ebeef7ddf680a852f3eff7f3f1f8f3f0f8f2f0f7f3f0f7f3f1f6f1eff3e7ebf0f7dd0081a841f3eff8f3f1faf2f0f9f3f0f8f3f0f8f3f1f6f0eef2e7ecfcf7dc006c9fdaf6f1ecf7f2edf6f1edf5f0edf4f1edf5f1eef2efebeceae8f5dddf72a4adf5f1eef6f1eff5f1eef4f1eff5f1eef4f1eff2efedebeae9f4dde075a3a3f5f1eff6f2f1f4f1eff4f1f0f4f1f0f4f0f0f2efeeebebeaf3dce078a498f5f0f1f4f2f2f5f1f1f3f1f1f4f1f1f4f1f1f1efefebebebf3dce07ba38ff4f0f1f4f2f4f4f1f2f3f1f2f4f2f3f4f1f2f1eff0ebebecf2dce27da283f3f1f4f5f2f4f3f1f4f3f1f3f4f1f4f3f1f3f1f0f1ebebedf2dce77fa175f3f1f4f4f2f6f3f1f5f3f1f5f4f2f4f3f1f5f1eff2eaeceef2dcee81a162f3f0f6f3f2f7f3f2f6f3f1f7f3f1f5f3f2f6f1eff3eaecedf2dcf983a04ff2f1f8f4f2f8f2f1f8f3f1f7f3f2f7f3f1f6f1f0f3e9ecf2f2db0084a13ff2f1f9f4f2f9f2f1f9f2f1f9f3f2f7f3f1f6f1f0f2e8ecfef3db007396cef6f2edf6f3eef5f3eef4f1eef5f2eff4f2eef2f0eceeebe9efe2df7796a6f5f2eff6f3f0f4f2eff4f2f0f5f2eff3f2eff2f0eeedebeaefe1df7a969ef5f2f0f5f3f1f4f3f1f4f2f0f4f2f1f3f2f0f2f0efecebebefe1de7c9696f4f2f1f5f3f2f4f2f2f4f2f2f3f3f2f4f2f1f2f0f0ecebeceee1df7e958bf4f2f3f4f3f3f4f3f3f4f2f3f3f2f3f4f2f3f1f0f0ececedeee1e380947ff3f2f4f5f4f4f3f2f5f3f2f3f4f3f4f3f2f4f1f0f2ececedeee1ea829470f3f2f4f4f3f6f3f3f6f3f2f5f3f2f5f3f3f4f1f0f3ececedeee1f283935ef3f2f6f4f4f7f3f2f7f3f3f6f3f2f6f3f2f6f1f1f3ecededede0fc85934df2f2f7f4f3f8f3f3f8f2f2f8f3f3f6f3f2f6f1f1f3ebecf5eee10086933ef2f2f8f4f3faf2f2f9f2f3f8f3f3f7f3f2f6f1f1f2eaec00efe1007986c2f4f4eef6f5f0f5f3eff4f3eff4f3eff5f3eff2f0ededebeaeceade7c86a0f4f4f0f6f4f1f4f4f0f4f3f1f4f3f0f3f3f0f2f0eeeeecebebe9dd7e869bf4f4f0f5f4f2f4f4f2f4f3f1f4f3f1f3f3f1f2f1f0edebebebe9dd808692f4f3f2f4f5f3f4f3f3f3f3f2f4f4f2f4f3f3f1f1f0edececebe8e1818586f4f4f3f4f4f4f4f4f3f3f3f4f4f4f3f3f3f3f1f1f2edececebe8e7838579f3f3f4f4f5f5f3f3f5f4f4f4f3f3f4f3f4f4f1f1f2edeceeebe8ed84846af3f4f5f4f4f7f3f4f5f3f4f6f3f3f5f3f3f5f2f2f2ececedebe8f685845af3f4f6f4f4f8f3f4f7f2f3f6f4f4f6f3f3f6f1f2f3ecededebe7ff87844af2f3f7f4f5f9f2f3f8f3f4f7f3f4f7f3f3f6f1f2f2ebedf8ece70088843df2f3f8f3f4f9f3f4f9f2f4f8f3f3f7f3f4f5f1f1f5eaee00ede7007d77b7f4f5eff5f5f1f5f5f0f4f4eff4f4f0f4f3f0f2f1eeeeebeae9f3dd80779df4f5f0f5f5f2f4f5f1f3f4f1f4f4f1f4f4f1f2f1efedebebe9f2dc827797f3f4f1f5f6f3f4f5f2f3f4f2f4f4f2f3f4f2f2f1f0edecebe9f1df83778cf3f4f3f5f6f4f3f4f3f4f5f3f3f4f3f3f4f2f2f1f1edecece9f1e4847680f3f5f3f4f5f5f4f5f4f3f5f4f3f4f4f4f4f3f1f2f2edecede9f0ea857673f3f5f4f4f5f6f3f5f5f3f5f5f4f4f5f3f4f4f1f2f2ededede9eff1867665f3f4f6f4f6f6f3f5f6f3f4f6f3f5f6f3f4f5f1f2f2ededede9eff9877556f3f5f7f3f6f7f3f5f7f3f4f7f3f5f7f3f4f5f1f2f3ededefe9ef00887547f3f5f8f3f5f8f3f5f8f2f5f8f3f5f7f3f4f5f1f2f2ebeefbebee0089753bf2f5f8f4f5f9f2f5f9f2f5f8f3f4f7f3f5f5f1f2f7ebee00ebee008067adf4f6f0f5f6f1f5f6f1f3f5f0f4f5f1f4f4f1f2f1efeee8eae700dc836798f4f6f2f4f7f2f4f5f2f4f5f2f3f5f1f4f5f2f1f1f0eee9ebe7fedc846792f4f6f2f4f7f4f4f5f3f3f6f2f4f5f3f3f4f2f2f1f1edeaece7fde1856786f3f6f3f4f7f4f4f5f4f3f6f3f4f5f4f3f4f3f2f2f1edeaede7fce7866779f3f6f4f4f6f5f3f6f5f3f6f4f4f5f5f3f5f4f2f2f1edeaeee7fbed87676df3f6f5f3f6f6f4f6f5f3f6f6f3f5f5f3f5f4f2f2f3edebece7faf5886760f2f6f6f4f6f7f3f6f7f3f6f6f3f5f6f3f5f5f1f2f2eeecede7f9fc886752f3f6f7f4f6f8f2f6f7f3f6f7f3f5f7f3f5f5f1f3f3edecf3e8f8ff896645f3f6f7f3f7f9f3f6f8f2f6f8f3f5f7f3f5f5f1f3f1ecedfee9f7008a6639f2f6f9f4f7f9f2f6f9f2f6f8f3f5f7f3f5f4f1f3f9ebed00eaf7008355a2f4f7f1f5f8f2f4f6f2f4f6f1f3f6f2f4f4f1f2eef0edf8ebe600db865594f3f8f2f4f7f3f4f7f3f3f6f2f4f6f3f3f4f2f2f0f0eef5ece500e0875689f3f7f4f4f8f4f3f6f3f4f7f3f3f5f4f3f5f2f2f0f1eef4ede500e587567ef3f7f4f4f8f5f4f7f4f3f6f4f3f6f4f3f5f4f2f1f1edf2ede600eb885672f3f7f5f3f8f6f4f7f5f3f6f5f3f6f4f3f5f5f2f2f2edf1ede600f1885667f3f7f5f4f8f7f3f7f6f3f6f5f3f7f6f3f5f5f2f2f2edf0ede600f889565bf3f7f7f3f8f7f3f7f7f3f7f6f3f6f6f3f5f5f1f2f3edf0efe700fd8a564ff2f7f7f4f8f8f2f7f7f3f7f7f3f6f7f3f6f5f1f2f2eceff7e800ff8a5642f3f7f8f3f8f8f3f7f9f2f7f7f3f6f7f3f6f5f1f3f3ebeeffe900008b5638f2f7f8f4f8f9f2f7f9f2f7f8f3f6f7f3f6f3f0f3fcebee00ea0000864198f3f8f2f5f8f3f4f8f2f3f6f2f4f5f3f3f1f2f2fbf0ea00ece800de88418cf3f8f2f4f9f4f4f8f4f3f6f3f3f6f3f4f2f3f1f8f1ea00ece800e4884281f3f8f4f4f9f5f4f7f4f3f7f3f3f6f4f4f4f4f1f5f1ea00ede800e9894376f3f8f5f4f8f5f3f8f5f3f7f5f3f7f4f3f3f4f2f4f2ea00ede800ef89436cf3f8f5f4f9f6f3f8f6f3f7f5f3f7f5f3f4f5f1f2f2eb00ebe800f78a4461f2f8f6f4f8f7f3f8f6f3f8f6f3f6f6f3f5f5f1f1f3eb00ece800fc8a4457f3f8f6f3f9f8f3f8f7f3f7f6f3f7f6f3f5f6f1f1f2eafff2e900fe8b444bf2f8f7f4f9f8f2f8f8f3f8f7f3f6f7f3f6f5f1f2f1e9fdfbea00ff8b443ff3f8f8f3f9f9f2f8f8f3f8f8f3f7f7f3f6f4f0f1f5e9fd00eb00008c4436f2f9f8f3f9f9f3f8f9f2f7f8f3f7f7f3f6f3f0f2fee8fc00ec000088288ff3f8f2f4f8f4f4f5f3f4f3f3f300f3f400f3f100f1e600ebeb00e3892883f3f9f4f4f8f4f4f7f4f3f4f4f3fcf4f400f3f100f2e600ebeb00e98a2a79f3f8f5f4f9f5f3f8f5f3f5f4f3f8f4f300f4f200f2e600eceb00ee8a2b70f3f9f5f4f9f5f3f8f6f3f6f5f3f5f5f300f4f100f2e700eceb00f48a2c66f3f9f5f4f9f7f3f9f6f3f6f5f3f4f6f3fff5f100f2e700eceb00fa8b2d5cf2f9f6f4faf7f3f8f7f3f7f6f3f5f6f3fcf6f100f2e600efec00fd8b2e52f2f9f7f4faf8f3f8f7f3f8f7f3f4f6f3fbf6f100f1e500f6ed00fe8b2f47f3f9f8f3faf8f3f8f8f3f8f7f3f5f7f2f9f5f100f2e500fcee00008c2f3df2faf8f3f9f9f3f9f8f3f8f7f2f6f8f3f7f3f100f9e400ffef00008c2f34f2faf9f4faf9f2f9f8f3f8f8f2f6f6f3f6f4f00000e40000f0000003c2f208ede9fff0ecfaefeafceeeb00f0ec00efec00ede900eae700e1df28aebafeedebfbf0edf9efedf7efedf3efedfcefed00eeeb00eae800e0e136adadfbeeedfaf0eff8efeff7efeef4efeef2f0ef00eded00ebe900e0e140aca1f9eeeff9f0f0f7eff0f7eff0f5f0eff1eff0faeeee00eaeb00e0e247ac94f8eef1f8f0f2f7eff1f6f0f1f5eff1f2f0f2f5eeef00eaec00e0e24cab89f8eef2f8f0f4f6eff2f6f0f3f5eff3f2f0f2f1eef100ebed00dfe151ab7ff7eef4f8f0f4f5f0f5f6eff4f4f0f4f3f0f3eeeef200ebee00dfe756aa6cf6eff6f7f0f6f6eff6f4f0f6f5eff5f3f0f5eceff3ffebee00def159ab57f7eef8f6f0f8f5f0f7f5eff7f4f0f7f3f0f6eceef3fdebee00dffd5caa46f6effaf6f0f9f5eff9f4f0f8f4f0f7f3f0f7eceef2fcebf600df0035a2e5fcefeafbf1edf9f0ecf8f0ecf6f1ecf4f0edf9eeeb00ebe700dce041a9b2fbf0ecf9f1eff8f0eef7f0edf6f0eef4f1eef2eeec00ebe900dce149a8a7f9f0eef9f1f0f7f0eff6f0eff6f1eff5f0efeeefeeffebea00dbe14fa89bf8f0f0f8f1f1f7f0f1f6f1f0f5f0f1f5f1f0eeefeffcebeb00dbe253a790f8f0f1f7f1f3f7f1f2f5f0f1f6f1f2f4f0f2eeeff0faecec00dae157a787f7f0f3f7f1f4f6f1f3f6f0f3f5f1f3f4f1f3eeeff1f8eced00dae45ba67af6f0f4f7f2f5f6f0f5f5f1f4f5f1f5f4f1f4efeff2f5ebee00daea5ea768f6f0f6f7f1f6f5f1f6f5f0f6f4f1f6f4f1f5eff0f3f4ebee00daf461a655f6f0f7f6f2f8f4f0f8f5f1f7f5f1f6f3f1f6f0eff4f2ecee00daff63a645f6f0f9f5f1f9f5f1f9f4f1f8f4f1f7f4f1f7efeff2f2ecf800da00479dd9faf1ecf9f3edf9f1edf7f1edf7f2eef5f1edf0efecfaebe800dee04f9fabf9f1eef8f2eff8f2eff6f1eef6f1eff6f2eff0efedf6ebe900dde0549fa2f8f1eff8f3f1f7f1f0f6f2f0f6f1f0f5f2f0f1efeef3ebea00dde1589e97f8f2f1f7f2f2f7f2f1f5f1f1f6f2f1f5f1f1f0f0eff2ebec00dddf5c9e8ff7f1f2f7f2f3f6f2f2f5f2f2f5f1f3f5f2f2f1f0f0f0ebed00dde15f9d84f6f1f3f7f3f4f5f1f4f6f2f4f5f2f3f4f2f3f1eff2efeced00dde6629c76f6f2f4f6f2f6f5f2f5f5f2f5f5f1f4f4f2f4f1f0f3eeeced00ddee649c64f6f1f6f6f3f7f5f1f6f4f2f6f5f2f6f4f2f5f1f0f3edeced00ddf8679b52f5f2f7f5f2f8f5f2f8f5f2f7f4f2f7f4f2f6f1f0f3ececf000dd00689b43f5f1f9f6f3f9f4f2f9f4f1f8f5f3f7f4f1f6f0f1f2ececfb00dd005491cdf8f2edf9f4eff7f3eef7f2eef6f2eef6f2eef2f0edefece900e4df5990a6f8f3eef8f4f0f7f2f0f6f3eff6f2f0f5f2eff2f0eeedecea00e3df5d919ef7f2f0f8f4f1f6f3f1f6f2f0f5f3f1f5f2f0f2f0efececeb00e3df609095f7f3f1f7f4f2f6f2f2f5f3f2f6f3f2f5f2f1f1f0f0ecececffe3df63908bf6f2f3f6f4f3f6f3f3f5f3f3f6f2f3f4f3f3f2f0f1ecececfee3e3658f7ff6f3f4f6f3f5f6f3f4f5f3f4f5f3f4f4f3f4f2f0f1ecedeefde2e9678f71f6f2f4f6f4f6f5f3f6f5f3f5f4f3f5f5f2f4f1f1f2ecedeefde2f1698e60f6f3f6f5f4f7f5f3f6f5f2f7f4f3f6f5f3f5f1f1f3ebededfde2fb6b8e4ff5f2f7f5f4f9f5f3f7f4f3f8f5f3f7f4f3f5f1f1f3ebedf3fde2006c8e42f5f2f8f5f4f9f5f3f9f4f3f8f4f3f7f4f3f6f1f1f2e9edfdffe2005d82c1f7f4eef8f5f0f7f4eff6f3eff6f3eff6f3f0f3f1edecebeafcecde6182a0f7f4f0f7f5f1f7f3f0f5f4f0f6f3f1f5f3f0f3f1eeececebfbebde648299f6f4f1f7f4f2f6f4f2f6f4f1f5f3f1f5f3f1f3f1f0ecedebfaeadd668192f6f4f2f7f5f3f5f4f3f6f4f2f5f3f3f5f3f2f2f2f0edececf9eae1688186f6f4f3f6f5f4f6f4f4f5f3f3f5f4f4f4f3f3f3f2f1ecededf9e9e66a8179f5f3f4f6f5f6f6f4f4f4f4f5f5f4f4f5f3f4f2f2f2ecededf9e9ed6c806bf5f4f5f6f5f7f4f4f5f5f4f6f5f4f5f4f3f5f2f2f2ecededf9e9f56d805cf5f4f6f6f5f7f4f4f7f5f4f6f4f3f7f5f4f5f2f2f3ebededf9e9fe6f7f4cf4f4f8f6f5f8f4f4f8f4f4f7f5f4f7f4f4f6f2f2f2eaeef6fae800707f40f4f4f8f5f5f9f5f4f9f4f4f8f4f4f7f4f4f5f2f2f2e8ee00fce8006473b7f6f5eff8f6f0f6f5f0f6f4f0f6f4f0f5f4f0f3f1eeeeeaebf6f6dd67739bf6f5f1f7f6f2f6f5f1f6f4f1f5f5f1f5f4f1f3f1efeeebebf5f4dc697397f6f5f1f7f6f3f5f5f2f6f4f2f5f5f2f5f4f2f2f1f0eeececf5f3de6b738cf6f5f3f6f6f4f5f5f3f5f4f3f5f5f3f5f4f2f3f2f1edecedf5f2e36c7380f6f5f4f6f5f4f5f6f5f5f4f3f5f5f4f4f4f4f3f2f1edecedf5f2ea6e7373f5f4f5f6f6f5f5f5f5f4f5f5f5f5f5f5f4f4f2f2f2ededeef5f1f06f7266f5f5f6f6f6f6f4f5f6f5f5f6f5f5f6f4f4f5f2f2f2edeeedf5f0f8707258f5f5f6f6f6f8f4f5f7f4f5f6f5f5f7f4f4f5f2f3f3ecedeff6f0ff717249f5f5f8f5f6f8f5f5f8f4f5f8f4f5f7f4f4f5f2f3f2eaedf9f8f00072723ef5f5f8f5f5f9f4f6f9f4f5f8f4f5f7f4f4f5f2f3f4e9ee00f9ef006964acf6f6f0f7f7f2f6f6f1f6f5f0f5f5f1f5f4f1f4f1efedeaebf300dc6c6497f6f7f2f6f6f2f6f6f2f5f6f2f5f5f1f5f4f2f3f1f0eeebecf2fedc6e6591f5f6f3f6f6f3f6f6f3f5f6f2f5f5f3f4f4f2f3f2f1eeebecf2fde16f6586f5f6f3f6f6f5f5f6f3f5f6f4f5f5f3f5f5f3f2f2f2eeebecf2fce770657af5f6f4f6f6f5f5f6f4f4f6f5f5f5f4f5f5f4f2f2f2eeecedf2fbed71646ef5f6f5f5f7f6f5f6f5f5f6f5f5f6f5f4f4f5f2f3f2edecedf3faf4726461f5f6f6f5f7f7f5f6f6f4f6f6f5f6f6f4f5f6f2f2f2edededf3f9fb736454f5f6f7f5f7f7f4f6f8f4f6f6f5f6f7f4f5f6f2f3f2ececf2f4f9ff746446f4f6f8f5f7f9f5f6f8f4f6f7f4f6f7f4f5f6f2f3f1eaedfcf6f80074643cf5f6f8f5f7f9f4f6f9f4f6f8f4f6f7f4f5f4f2f3f7e9ed00f7f8006e54a2f5f7f1f7f7f3f6f7f1f5f6f1f5f6f2f5f4f1f3eff0ebf8ecf300db705493f6f7f2f6f8f4f5f7f2f5f6f2f5f6f3f5f4f2f2f0f1ebf6ecf300df71548af5f8f3f6f7f4f6f7f3f4f6f4f5f6f3f5f5f3f2f1f1ecf4ecf200e572557ff5f7f3f6f7f5f5f7f5f5f7f4f4f6f4f5f5f3f2f1f2ebf3edf300ea735573f5f7f5f5f8f5f5f7f5f5f6f5f4f6f5f5f5f4f2f2f2ebf2edf300f1745568f4f7f5f6f8f7f4f7f6f5f6f5f4f7f6f5f5f4f2f2f3ebf1ecf300f874555df5f7f6f5f8f7f5f7f7f4f6f6f5f7f6f4f6f5f2f2f3ebf0eef300fd755550f5f7f7f5f8f8f4f7f7f4f7f7f5f6f7f4f6f6f2f3f2eaf0f5f4ffff765544f4f7f7f5f8f9f4f7f8f4f7f8f5f6f7f4f6f5f1f3f2eaf0fef5ff0076553af5f7f8f5f8f9f4f7f9f4f7f8f4f7f7f4f5f4f1f4f9eaef00f5ff00724199f5f8f1f6f8f3f6f8f3f5f6f2f5f5f2f5f2f2f2faf1e400ebf800de74418cf5f9f3f6f8f4f5f8f3f4f7f3f5f5f4f5f3f2f2f7f1e500ecf700e4744282f5f8f3f6f9f5f5f8f4f5f7f4f4f5f4f5f4f3f2f5f2e500ecf700e9754377f5f8f5f5f8f5f5f8f5f5f7f4f4f7f5f5f4f4f2f3f2e600ecf600ef75436df5f8f5f5f9f6f5f8f5f5f7f6f4f7f5f4f4f5f3f2f2e700ebf500f6764462f4f8f6f6f8f7f4f8f6f5f8f6f4f6f6f4f5f5f2f1f3e900ecf400fb764458f5f8f6f5f9f8f4f8f7f5f7f6f4f7f7f4f5f5f2f1f3e8fff0f500fe77444cf4f8f7f5f9f9f5f8f7f4f7f7f4f7f7f4f6f6f2f1f1e8fef9f500ff784441f4f8f8f5f9f8f4f8f9f4f8f7f4f7f7f4f6f5f2f1f4e7fdfff60000784438f4f8f8f5f9f9f4f8f9f4f8f8f4f7f7f4f6f3f1f2fce8fc00f60000752b90f5f8f2f6f8f4f5f7f3f5f3f3f5fbf3f400f2f200f1df00ecfc00e2762b84f5f9f3f6f9f5f5f7f4f4f4f4f5f8f3f400f4f200f1e200ecf900e8772c7af5f9f5f5f9f5f5f8f4f4f5f5f5f5f4f400f4f200f2e300ecf800ed772e71f5f8f4f5faf6f5f8f6f4f6f5f5f4f5f4fef4f200f2e500ebf600f4772f67f5f9f5f5f9f7f5f8f6f4f7f5f4f4f6f5fcf5f200f2e600ebf500fa78305df4f9f6f5f9f7f5f8f7f4f7f6f4f5f6f4faf6f300f2e600eef500fd783053f4f9f7f5faf8f5f8f7f4f8f7f4f5f6f4f8f6f300f2e500f4f600fe783149f5f9f7f5f9f8f4f9f8f4f8f7f4f5f7f4f7f6f300f1e400fbf7000079313ef4faf8f5f9f9f4f9f8f4f8f8f4f6f7f4f5f4f200f8e500fef70000793236f4f9f8f5f9f9f4f9f9f4f8f8f4f7f7f4f5f3f1ffffe500fff8000000baf100eee900f1eb00efeb00f0eb00efec00f0ec00eeea00ebe700dfdf00aab800efec00f0ed00f0ed00efed00f0ed00f0ee00eeeb00ebe800dee100aaad00efed00f0ef00f0ee00f0ee00f0ef00efef00efec00ebea00dee200a99f00efef00f0f100f0f000f0ef00f0f000f0f000eeee00ebeb00dee300a99300eff100f0f200f0f100f0f100f0f200f0f100efef00ebec00dee300a88800eff300f0f300f0f300f0f200f1f300f0f200eff100ebed00dde200a87f00eff300f1f500f0f400f0f400f0f400f1f400eef200ecee00dde611a76efeeff5f7f1f7faf0f600f0f500f1f500f0f500eff300ecef00ddef1fa65afcf0f8f8f1f8f3f0f7faf0f700f0f600f1f600eff300ecee00dcfb26a74afbeff9f8f1faf4f1f8f3f0f800f0f700f1f700eff300ebf200dd00009fe400f0ea00f2ed00f0ec00f1ec00f1ed00f1ed00efeb00ebe700dae000a6b100f1ed00f1ee00f1ee00f1ee00f1ee00f1ee00efec00ebe900dae100a5a600f1ee00f2f000f1ef00f0ef00f1f000f1ef00efee00ecea00d9e200a59a00f1f000f2f100f1f100f1f000f1f100f1f000efef00eceb00d9e212a490fef1f1f9f2f3f7f1f200f1f200f1f200f1f100f0f000eced00d9e120a486fcf0f3faf2f4f6f1f3f4f2f300f1f400f1f200f0f200eced00d9e329a37bfbf1f4faf2f5f6f1f5f4f1f4f8f2f400f1f400f0f200ecee00d8ea31a369faf1f6f9f2f7f6f1f6f5f2f5f2f1f6fff2f500eff300edee00d8f336a357faf0f7f8f3f9f7f1f7f5f1f7f1f2f6fbf1f600f0f300ecee00d9fe3aa249f9f1f8f8f2f9f6f2f9f5f1f8f2f2f7f8f1f600f0f300ecf500d900009ad800f2ec00f3ee00f2ed00f2ed00f1ed00f2ee00f0ec00ebe800dfe0029aab05f2edfef3f0fbf2ee00f1ef00f2ef00f2ef00f0ed00ebe900dfe11c99a1fef2effcf3f1f8f2f0f5f2effdf2f000f2f000f0ef00ebea00dfe1279997fcf1f0fbf3f2f8f3f2f6f2f1f4f2f100f1f100f1ef00ebec00dee02f998efbf2f2faf3f3f8f2f2f6f2f3f4f2f2faf2f200f0f100ecec00dee1359884faf2f4faf3f4f7f2f4f7f3f3f4f2f4f5f2f300f0f100eced00dee63a9877faf1f4f9f4f6f7f2f5f6f2f4f5f3f5f2f2f4fff0f200edee00dded3f9765f9f2f6f8f3f7f7f2f6f6f3f6f5f2f6f2f2f5fcf1f300eded00ddf7439754f8f2f8f8f3f8f7f2f7f6f2f7f4f3f7f2f2f6faf1f300edee00dd00459647f8f2f8f8f3f9f6f3f9f6f2f8f5f3f7f1f2f6f9f1f200edf800dd00218dccfef3edfcf4effaf3eef8f2eef6f3effdf3ee00f0ed00ece900e6df2d8ba5fcf3effbf4f0faf4eff8f2f0f5f3f0f5f3ef00f0ee00ecea00e5e0358c9cfbf3f0faf4f2f9f3f1f7f3f0f6f3f1f4f3f0fcf0ef00eceb00e5df3a8b95faf3f1faf5f2f8f3f2f8f3f2f6f3f2f3f3f1f9f0f000edec00e4df3f8b8bf9f3f3f9f4f4f8f3f3f7f3f3f6f4f3f4f2f2f6f1f100eded00e4e2428a80f9f3f4f9f5f4f8f3f5f6f3f4f6f3f4f4f3f3f4f1f200eded00e4e9468a71f8f3f5f9f4f6f7f4f5f6f3f5f6f3f5f4f3f5f2f1f200edee00e4f0498961f8f4f6f8f4f7f7f3f7f6f3f6f6f4f6f4f3f5f0f1f300eeed00e3fa4c8951f8f3f8f7f4f8f7f4f7f6f3f8f5f4f6f4f3f6eff1f300eef100e3004d8945f8f3f8f7f4f9f7f4f8f6f3f8f5f3f8f4f4f6eef1f100eefb00e300387ec1fbf4eefaf5f0faf4eff8f4eff7f4eff6f3eff4f1ee00ebea00eedf3e7e9ffbf4eff9f5f2f9f4f0f8f4f0f7f4f1f5f3f0f1f1ee00eceb00edde437e99f9f4f1faf5f2f8f4f2f7f4f1f7f4f1f5f3f2f1f2effeecec00ecdd467d91f9f4f2f9f6f3f8f4f3f7f4f2f7f4f3f5f3f2f0f2f0fdeded00ebe0497d86f9f4f3f8f5f4f8f5f4f7f4f4f6f4f3f5f3f3f0f2f1fceded00ebe64c7d7af8f4f4f8f5f5f7f4f5f7f4f4f6f5f5f5f3f3f0f2f2fbedee00ebec4e7c6cf8f4f5f8f6f6f7f4f6f6f4f5f6f4f6f5f4f4f0f2f3faeeed00eaf4507c5df8f4f6f8f5f8f6f5f6f6f4f7f6f4f6f5f4f5f0f2f3f9eeed00eafd527c4ef8f4f7f7f5f9f7f4f7f5f5f8f6f4f7f5f4f5f0f2f3f8eef400ea00547b42f7f5f8f7f5faf6f4f8f6f5f8f6f4f7f4f4f6f0f2f1f8eefe00ea004570b6f9f5effaf6f1f9f5f0f8f5f0f7f4f0f6f4f0f2f1eef8ebeb00f7de4a709af9f5f1f9f6f2f8f5f1f7f5f1f7f5f1f6f4f1f2f1eff6ebec00f6dc4c7096f9f5f1f9f6f3f7f5f2f7f5f2f7f5f2f6f4f2f2f1f0f5ecec00f5de4f708df8f5f2f8f6f4f8f5f3f7f5f3f6f5f3f6f4f3f2f2f1f4ecec00f4e3517080f8f5f4f8f6f5f7f5f4f7f5f4f6f5f4f6f4f3f1f2f2f4eded00f3e9536f74f7f6f4f8f6f6f7f5f5f6f5f5f7f5f5f5f4f4f2f3f2f3eced00f3f0546f67f8f5f6f7f6f6f7f6f6f6f5f6f6f5f5f6f5f5f2f2f3f2eced00f3f7566f59f7f5f6f8f6f8f6f6f7f6f5f7f6f5f6f5f4f5f2f3f3f2edef00f2fe586f4bf7f5f8f7f6f8f6f5f8f6f6f7f5f5f7f5f4f6f3f3f2f1edf700f200596e40f7f6f8f7f6f9f6f5f9f5f5f8f6f6f7f5f4f6f2f3f1f1ed0000f2004e62acf9f6f0f9f7f2f8f6f1f7f5f0f7f5f1f7f5f1f2f1eff1eceb00ffdd526296f8f6f2f8f7f2f8f6f2f7f6f2f7f5f2f6f4f1f2f2f0f0ecec00fedc546291f8f6f3f8f7f3f7f6f3f7f6f2f6f5f3f6f5f3f3f2f0efecec00fde1556286f8f6f3f8f7f5f7f6f4f6f6f3f7f6f3f6f4f4f2f2f1efeded00fce657627af7f6f4f8f7f5f7f6f5f6f6f4f6f6f5f6f5f3f3f2f2efecedfffced58626ef7f6f5f8f7f6f6f6f6f7f6f5f6f6f5f5f5f5f3f2f2f0ededfefbf3596262f7f6f6f8f7f7f6f6f6f6f6f6f6f6f6f5f5f5f4f3f3f0ecedfdfbfa5a6255f7f6f7f8f7f8f6f6f7f6f6f7f5f6f6f6f5f6f3f3f2f0edf2fdfafe5c6248f7f6f8f6f7f8f6f6f8f6f6f8f6f6f7f5f5f6f3f3f1efedfafefa005d613ef6f7f8f7f7f9f6f6f9f5f6f8f6f6f7f5f6f5f3f3f4eeec00fffa005652a3f7f8f0f9f7f3f7f7f1f7f6f2f7f6f1f6f4f2f3efefecf9ec0000dc585392f8f7f2f8f8f4f7f7f2f7f6f3f6f6f2f6f4f2f3f0f1ebf7ec0000df5a538af7f7f3f8f8f4f7f7f4f6f6f3f6f6f3f6f5f3f3f1f1ebf5ec0000e55b537ff7f7f4f7f8f5f7f7f4f6f7f4f7f6f4f5f5f4f4f1f1eaf5ed00ffea5c5374f7f8f4f7f7f6f6f7f5f7f7f5f6f6f4f5f5f5f4f2f2ecf4ecfefff15d5369f6f8f5f7f7f6f7f8f6f6f6f6f6f7f5f5f5f5f4f2f2edf3ecfdfff85d535ef7f8f6f7f7f7f6f8f6f6f6f7f6f7f6f5f6f5f4f2f3edf3edfdfefd5e5351f7f8f7f7f7f8f6f8f7f6f7f7f5f6f7f6f6f6f3f3f2edf2f4fdfeff5f5345f7f8f8f7f8f9f5f7f8f6f7f7f5f6f7f6f6f6f3f3f1edf2fdfdfe0060533cf6f8f8f7f8f9f6f7f9f5f7f8f6f7f7f5f6f4f2f3f7eef100fdfe005c4199f7f8f2f8f8f3f7f8f2f7f6f2f6f5f3f6f2f2f3faf0e800eb0000de5e418df7f9f3f7f8f4f7f8f3f6f6f3f7f6f3f5f3f3f4f7f1e700ec0000e35f4282f6f8f4f8f9f5f6f7f4f7f7f4f6f6f3f5f4f4f4f5f1e700ec0000e95f4378f7f8f4f7f8f6f7f8f4f6f7f5f6f6f4f5f5f5f4f3f2e700ec0000ee60436df6f8f6f7f9f6f7f8f5f6f7f5f6f6f5f5f5f5f4f2f2e900ecfe00f5604363f7f9f6f7f8f7f6f8f6f6f7f6f6f7f6f5f5f5f4f1f2eb00ecfc00fb614459f6f8f6f7f8f8f6f8f7f6f8f6f6f7f6f5f5f6f3f1f2ecfff0fc00fe62444df6f8f8f7f9f8f6f8f7f5f7f7f6f7f7f5f6f6f3f1f1ecfef8fc00ff624442f7f8f8f6f9f9f6f8f8f5f8f8f6f7f7f5f6f5f3f1f2ecfdfffc0000634439f6f8f9f7f9f9f5f8f9f6f8f8f5f7f7f5f7f3f2f1faecfc00fd0000602d90f7f9f3f8f8f4f6f7f3f7f4f3f6f7f3f600f2f100f1e700eb0000e2622e85f6f8f3f8f9f5f6f8f4f6f5f3f6f4f4f600f4f200f1e600ec0000e7622f7bf7f8f4f7f9f6f6f8f4f6f6f5f6f4f4f6fef4f200f2e600ec0000ec633071f6f9f5f7f9f6f6f8f5f6f6f5f6f5f5f5fbf5f300f2e800ebfe00f3633168f6f9f5f7f9f7f6f8f6f6f7f5f6f5f6f5f9f5f300f2e900ebfd00f963325ef6f8f6f7faf7f6f8f7f6f7f6f5f6f6f6f7f5f200f3eb00edfc00fd643255f6f9f6f7f9f8f5f9f7f6f7f7f5f7f6f6f5f6f200f2eb00f3fc00fe64334af6f9f7f7f9f9f6f9f7f5f7f8f5f7f6f6f4f6f200f1eb00fbfc00ff64333ff7f9f8f6f9f9f6f9f9f5f8f7f5f7f8f6f4f4f1fff6ec00fefc0000653337f6f9f9f7faf9f5f8f9f5f9f8f5f7f7f6f4f2f0fefeec00fffd000000b3ef00efe900f1ec00f0eb00f0ec00f1ec00f0ec00efea00ebe700dcdf00a8b700efec00f1ee00f1ec00f0ed00f0ee00f1ed00eeec00ece800dce200a7ab00efed00f2ef00f0ef00f0ee00f1ef00f0ee00efed00ebea00dce200a79f00efef00f2f000f0f000f1f000f0f000f1f000efef00ebeb00dce200a69300f0f000f1f300f0f100f1f100f1f200f0f100f0ef00ebed00dbe300a68800f0f200f1f300f1f300f0f300f1f200f1f300eff100eced00dbe200a57e00f0f400f1f500f1f400f1f400f1f400f1f400eff100ecee00dbe600a46f00f0f600f2f600f1f600f1f500f1f500f1f500eff300ecef00dbee00a35c00f1f800f1f800f1f700f1f700f1f600f1f600f0f300ecee00dbf900a34e00f0f900f2f900f1f800f1f800f1f700f1f600f0f300ecf000db00009ce200f0eb00f3ed00f1ec00f1ed00f2ec00f1ed00efeb00ece800dae000a2b000f1ed00f2ee00f2ee00f1ee00f2ee00f1ef00efec00ece900dae100a1a500f1ef00f3f000f1ef00f2ef00f1f000f1ef00f0ee00ecea00dae200a09a00f1ef00f3f200f2f100f1f000f2f100f1f000f0ef00ecec00dae2009f8f00f2f100f2f300f2f200f1f200f2f200f2f100f0f000eced00d9e100a08700f1f300f2f300f2f400f2f300f2f300f2f300f0f100eced00d9e3009f7c00f1f400f3f500f2f500f2f400f1f400f2f400f1f200ecee00d9e9009e6b00f2f500f2f700f2f600f2f600f2f500f2f500f0f300edee00d9f2009e5900f1f800f3f800f2f700f2f700f2f600f2f600f0f300eded00d9fd009e4b00f1f900f3f900f2f900f2f700f2f700f2f700f0f200edf300d9000096d700f2ec00f3ee00f3ed00f2ed00f2ee00f2ee00f0ec00ece800e1e00095aa00f2ee00f3ef00f3ef00f2ee00f2ef00f2ef00f0ee00ece900e1e10094a000f2f000f4f000f2f000f3f000f2f000f2f000f1ef00ecea00dfe100949700f3f000f3f200f3f100f2f200f3f100f2f100f1ef00ecec00dfe000948e00f2f200f3f300f3f200f3f300f2f200f3f200f0f100eded00dfe000938500f2f300f4f400f3f400f2f300f3f400f3f300f0f200eded00dfe500927700f3f500f3f500f3f500f3f500f3f500f2f400f1f200edee00dfec00926700f2f600f4f600f3f700f3f500f2f600f3f500f1f300edee00dff500915600f3f700f4f900f3f700f2f700f3f700f3f500f1f300edee00dfff00914900f3f900f3f900f3f800f3f800f3f700f3f600f1f300edf500df000088cc00f4ec00f4ef00f3ef00f3ee00f3ee00f3ef00f1ed00ece900e8e00087a400f3ee00f5f100f3ef00f3f000f3ef00f3f000f1ee00edea00e6e000879c00f4f000f4f200f4f000f3f100f3f100f3f000f1ef00edec00e6df00879300f3f200f5f200f4f200f3f200f3f200f3f200f2f000ecec00e6de00868c00f4f200f4f400f4f300f4f300f3f300f3f200f2f100eced00e6e200868000f3f400f5f500f4f400f3f400f4f400f3f400f2f100edee00e5e800857200f4f500f4f600f4f500f4f500f4f500f3f500f2f200edee00e5ef0b8562fdf4f6f9f4f7fff4f700f4f600f3f600f4f500f1f300eeed00e5f9168553fcf3f7f9f5f8f5f4f800f3f700f4f700f4f600f1f300eeef00e5001b8447fcf4f8f9f5f9f4f4f9fcf3f700f4f800f4f600f1f200eef800e500007ac000f5ee00f5f000f4ef00f4f000f4ef00f4ef00f1ee00ebea00f0df007a9f00f5ef00f5f100f4f100f5f000f4f000f3f100f1ef00ecea00efdf007a9800f4f100f6f200f4f100f5f200f4f100f3f200f2ef00ecec00eedd057a9100f4f2fdf5f3fef5f300f4f200f5f300f3f200f2f100ecec00eee0137986fef5f3fbf5f5f8f5f3fcf4f400f5f300f3f300f2f200eded00ede51c797afcf4f4fbf6f6f7f5f4f6f4f500f5f400f4f400f1f200eded00edec22786dfcf5f5faf6f6f8f4f6f4f5f5fcf4f500f4f500f2f300eded00edf327785efbf5f6faf5f8f8f5f6f5f5f7f7f4f600f4f500f2f300eded00edfc2b7850fbf4f7f9f6f8f8f5f8f5f4f7f4f5f700f4f600f2f300edf200ed002e7845faf4f8f9f6f9f8f5f8f5f4f8f3f5f7fff4f600f2f100edfc00ed000a6db600f6effef6f1fbf5f0fdf5f000f4f000f4f000f1ee00eceb00f8de196d9afef6f1fcf6f2fbf5f1f7f5f1fbf5f100f4f100f1ef00ecec00f7dc216d96fdf5f1fbf7f3faf5f2f7f5f2f6f5f200f4f200f2f000ecec00f6de266d8dfcf5f2fbf6f4f9f6f3f8f5f3f5f5f3fdf4f300f2f100ecec00f6e32b6d81fbf5f3faf6f5f9f6f4f8f5f4f5f5f4faf5f400f2f100ebed00f6e92e6c74fbf6f5faf6f6f9f6f5f7f5f4f5f5f5f8f5f400f2f300ebed00f6ef316c68fbf6f5faf6f7f8f5f6f7f6f6f5f5f5f6f5f500f2f300ebec00f6f7346c5afaf5f7faf7f7f8f5f7f7f6f7f5f5f6f4f5f500f2f300ebef00f6fd376c4dfaf5f7f9f7f8f8f5f8f6f6f8f6f5f6f3f5f6fff2f200ebf700f6ff386c42faf5f8f9f6f9f8f6f9f6f6f8f5f5f7f4f5f6fef3f100eafe00f6002960acfcf6f0fbf7f2fbf6f1f9f6f0f7f5f1f6f4f1fff1ef00f0eb00fddd2e6096fcf6f2fbf7f2faf6f2f8f6f2f7f5f2f5f5f1fdf2f000eeec00fddd326091fbf6f2faf7f3faf7f3f8f5f3f7f6f2f5f5f3fbf1f000efed00fce0356087faf6f3faf7f4f9f7f4f8f6f3f7f5f4f5f5f3faf2f100eeed00fce637607bfaf6f4faf7f5f9f7f4f8f6f5f6f5f4f5f5f4f9f3f200eded00fcec39606ffaf6f5faf7f6f8f7f5f8f6f5f6f6f5f5f5f5f8f2f200eded00fcf33b6063faf6f6f9f7f7f8f7f6f8f6f6f6f6f6f5f5f5f7f3f200eced00fcfa3d6056faf6f7f9f7f8f8f7f7f7f6f6f6f6f7f5f5f6f6f3f200ecf100fcfe3f5f49f9f7f8f9f7f9f8f6f8f7f7f7f6f6f7f5f5f6f5f3f100ecfa00fcff405f40f9f7f8f9f7f9f8f6f8f6f7f8f6f6f8f6f5f5f4f3f200ec0000fc003851a3faf7f1fbf8f2f9f7f2f9f6f1f8f6f2f6f4f1f4eef0fffceb00ffdc3b5193faf8f2fbf8f3f9f6f3f8f7f2f7f6f2f6f4f3f3f0f0fff9ec00ffdf3d528bfaf7f3faf8f4f9f7f3f8f6f3f7f6f3f6f5f3f3f0f1fef8ed00ffe43f527ff9f7f4faf8f5f9f7f4f7f7f4f8f6f4f5f5f4f3f1f2fef6ec00ffea405274faf7f5f9f8f5f8f7f5f8f7f5f7f6f5f6f6f4f3f1f2fdf5ed00fff0425269f9f7f6f9f8f6f8f7f6f7f7f5f7f7f6f6f5f5f3f2f2fdf4eb00fff843525ef9f7f6f9f8f8f8f8f6f7f6f6f7f7f6f6f6f6f2f2f2fdf4ed00fefd445252f9f7f7f9f8f8f8f8f7f7f7f7f6f6f7f7f6f6f2f2f2fcf4f400fefe455246f9f7f8f9f8f9f7f8f8f7f7f7f7f6f7f6f6f6f3f3f1fbf3fc00fe0046523df9f7f8f9f8faf7f8f8f7f7f8f6f7f8f7f5f4f2f3f5fbf30000fe00424199f9f8f2faf9f3f9f7f3f9f6f2f7f5f2f7f2f2f2faf0f900ec0000dd44418dfaf9f3f9f8f4f9f8f3f8f6f3f7f6f3f6f3f3f2f7f1f900ec0000e3464283f9f8f4f9f9f4f8f7f4f8f7f4f7f6f4f6f4f3f2f5f2f900ec0000e8474379f8f8f4f9f8f5f9f8f5f7f7f4f7f6f5f6f5f4f2f3f2f900ec0000ee47436ef9f8f5f9f9f6f8f7f6f7f8f5f7f6f5f7f5f4f2f2f3f800eb0000f5484364f9f8f6f8f9f6f8f8f6f7f7f6f7f7f6f7f5f5f3f1f3f700eb0000fb49445af8f8f6f9f8f7f8f8f7f7f8f7f7f7f6f6f5f5f3f1f3f8fff0ff00fd4a444ef8f8f8f9f8f8f7f8f7f7f8f7f7f7f7f7f5f6f3f2f1f7fef7ff00ff4a4443f9f8f8f8f9f9f8f8f8f7f7f8f6f7f7f7f6f5f3f2f2f7fdfeff00004b443bf9f8f8f8f9f9f7f8f9f7f8f8f6f7f8f7f6f3f2f2f9f8fcffff0000492f91f9f9f3f9f9f4f9f7f3f8f4f3f7f4f2f700f3ea00f0fc00ec0000e14b3085f9f8f4f9f9f5f8f8f3f8f5f4f6f5f4f7fdf3eb00f1fb00ec0000e74c317cf8f8f4f9f9f5f8f8f5f8f6f4f6f6f4f7faf4eb00f2fb00ec0000ec4c3272f9f8f5f8f9f6f8f8f5f7f7f5f7f6f5f7f8f4ec00f2fa00ec0000f24d3369f8f8f5f8f9f6f8f8f6f7f7f6f7f7f5f7f6f5ee00f2f800eb0000f94d335ff8f9f6f9f9f7f7f8f7f7f8f6f7f7f6f7f4f5ee00f2f900edff00fd4d3455f9f8f7f8faf8f7f8f7f7f8f7f7f7f6f7f3f6ef00f1f800f3ff00fe4e344bf8f9f7f8f9f8f8f9f8f7f7f7f6f8f7f7f2f6f000f1f700faff00ff4e3540f9f8f8f8f9f9f7f9f9f7f8f7f6f8f8f7f2f4effff5f800feff00004f3538f8f8f9f8faf9f7f8f9f7f9f8f6f7f7f7f3f3eefefcf900ffff000000adee00f0e900f1ec00f1ec00f1eb00f1ec00f0ec00efeb00ece700d9e000a7b600f0eb00f2ee00f0ed00f1ed00f1ed00f1ee00efec00ece800d9e200a6aa00f0ed00f2f000f1ee00f1ef00f1ee00f1ef00efed00ecea00d9e300a59d00f0ef00f2f100f1f000f1f000f1f000f1f000f0ef00eceb00d9e300a49200f0f000f2f200f1f200f1f100f2f200f1f100f0f000ecec00d9e300a38800f0f200f2f400f2f200f1f300f1f300f2f200eff100eded00d9e300a27e00f1f400f2f500f1f400f2f400f1f400f1f300f0f200edee00d9e500a17000f1f600f2f600f2f600f1f500f2f500f1f500f0f300edee00d9ee00a05e00f1f800f3f800f2f700f1f600f2f700f1f500f0f300edee00d9f800a05000f1f900f3fa00f1f800f2f700f2f700f1f600f0f300edee00d900009ae200f1ea00f2ed00f2ed00f2ec00f2ed00f1ed00f0eb00ece800dce0009daf00f1ed00f3ef00f2ee00f2ee00f2ee00f1ee00f0ed00ece900dce1009ca500f1ee00f3f000f2f000f2ef00f2ef00f2f000f0ee00ecea00dce2009b9900f2f000f3f200f2f000f2f100f2f100f2f000f0ef00ecec00dbe2009b8f00f2f100f3f300f2f200f2f200f2f200f2f200f1f000ecec00dbe1009a8700f2f300f3f400f3f300f2f300f2f300f2f300f1f100eced00dbe3009a7c00f2f400f3f600f2f400f2f400f3f500f2f400f1f200eded00dae900996c00f2f600f3f600f3f600f2f600f3f500f2f500f1f300ecee00dbf100995b00f2f700f3f800f2f800f3f600f2f700f3f500f0f300edee00dbfb00984e00f2f800f4f900f2f900f3f700f2f700f3f600f0f300edf100db000092d600f2ec00f4ee00f2ed00f3ee00f3ee00f2ed00f0ec00ece900e3e00090a900f3ee00f3f000f3ee00f3ef00f3ef00f2ef00f1ee00ece900e2e1008fa000f3ef00f4f100f3f000f3f000f2f000f3f000f1ef00eceb00e1e000909600f2f100f4f200f3f100f3f100f3f200f3f100f1f000edeb00e0e0008f8e00f3f200f4f300f3f300f3f200f3f200f3f300f1f000eded00e0e0008e8500f3f300f4f500f3f300f3f400f4f300f2f400f1f100eded00e1e5008e7800f3f500f4f500f3f500f3f500f3f400f3f400f1f300edee00e1eb008d6800f3f600f4f600f4f700f3f500f3f600f3f500f1f300edee00e1f4008d5800f3f700f4f800f3f800f4f600f3f700f3f600f1f300eded00e1fe008d4c00f3f800f4f900f3f800f3f800f4f700f3f600f1f300edf300e1000085cb00f3ed00f4ef00f4ee00f4ee00f3ef00f3ef00f1ed00ece900eae00083a300f4ef00f4f000f4f000f4ef00f3f000f3f000f1ee00edea00e8e000849c00f3f000f5f100f4f100f3f100f4f100f3f000f2ef00ecec00e8df00839300f4f200f4f200f5f200f3f200f4f200f3f200f2f000edec00e7de00828c00f4f200f5f400f4f300f4f300f4f300f3f300f2f100ecec00e8e200828100f4f300f5f500f4f400f4f400f4f400f3f400f2f200eced00e8e800817300f4f500f5f500f4f600f4f500f4f500f4f400f2f200ecee00e8ef00816300f4f600f5f700f4f700f4f600f4f600f4f500f2f300eced00e8f800815500f4f700f5f800f4f700f4f700f4f700f4f600f2f300ecef00e8ff00814900f4f800f4f900f5f800f4f800f4f700f4f600f2f300ecf600e8000078c000f4ee00f5f000f5ef00f4ef00f4f000f4ef00f1ee00ebea00f2df00779e00f5f000f5f100f5f000f4f100f4f000f4f100f2ef00ebeb00f1de00779800f4f100f6f200f5f100f4f200f5f100f3f200f2ef00ebec00f1dd00769100f5f200f6f300f5f300f4f200f5f300f4f200f1f100ebec00f1e000768700f5f300f5f400f5f400f5f300f5f400f4f300f1f100ebed00f1e500767b00f4f400f6f500f5f500f5f400f4f400f5f400f2f200eaee00f1eb00756d00f5f600f6f600f5f500f5f600f4f500f5f500f2f200eaee00f1f200755f00f5f600f5f800f6f600f4f700f5f600f5f500f2f300eaed00f1fb00755100f4f700f6f900f5f700f5f800f5f600f5f600f2f300eaf200f1ff00744600f5f800f6f900f5f900f5f800f5f700f5f600f2f100eafa00f100006bb600f5ef00f6f100f6f000f5f000f4f000f5f000f1ee00eceb00f9df006b9900f5f100f6f200f6f100f5f100f5f100f4f100f2ef00ebec00f9dd006a9500f6f100f6f300f6f200f5f200f5f200f5f200f1f000ebec00f9de006a8d00f6f300f6f300f6f300f5f300f5f300f5f300f2f100eaed00f9e2006a8100f5f400f7f400f6f500f5f300f5f400f5f400f2f100eaee00f9e8006a7500f5f400f7f600f6f500f5f500f5f500f5f400f3f200e9ee00f9ee00696800f6f600f7f700f5f500f6f600f5f600f5f500f3f200e9ed00f9f600695b00f6f600f6f800f6f700f6f600f5f700f5f500f3f300e9ee00f9fd00694e00f6f700f6f900f6f800f6f700f5f700f5f500f4f300e8f500f9ff00694400f6f800f6f900f6f800f6f800f5f700f5f600f4f100e8fd00f900005eac00f6f000f7f200f6f100f6f000f5f100f5f100f1ef00f2eb00fcde005e9600f6f100f8f200f6f200f6f200f5f200f5f100f1f000f1ec00fcdd005e9100f6f200f8f400f6f200f6f300f5f300f5f200f2f100f0ec00fce0005e8700f6f300f8f400f6f400f6f300f6f400f5f300f2f100eeed00fde6005e7b00f6f400f7f500f7f500f6f400f6f400f5f400f3f200eded00fdec005e6f00f6f500f7f600f7f600f6f500f6f500f5f500f3f200edec00fdf3015e6400f6f6fff7f600f7f700f6f600f6f500f6f600f3f200ecec00fdfa0a5d57fef7f7fbf7f7fdf7f800f6f600f6f700f6f500f3f300ecf000fdfe115d4bfdf7f7fbf7f9f8f7f8fff6f700f6f700f6f600f3f100ecf900fdff145d41fef7f8faf7f9f7f7f9fdf6f800f6f700f6f600f3f100ecff00fd000050a300f7f100f8f200f7f200f6f100f6f200f4f100eff000fceb00ffdd05509201f8f2fef8f3fcf7f300f6f200f6f300f5f200eff000faec00ffdf0e518bfff7f3fcf8f4fbf7f3fcf6f400f6f300f5f300f1f100f8ec00ffe4145180fef7f4fbf8f4faf7f5f9f7f400f6f400f5f300f1f200f7ec00ffea195175fcf7f4fcf8f6f8f7f5f8f7f5fff6f400f6f500f1f200f6ec00fff01c516afcf7f5fbf8f7f9f7f5f7f7f6fdf7f500f5f500f2f200f5ec00fff71f515ffcf7f6fbf8f7f9f7f7f6f7f6fbf7f600f6f500f2f300f4ec00fffd225153fcf7f7faf8f8f9f7f7f6f7f7f9f7f700f6f500f2f300f4f300fffe245147fcf7f8fbf8f9f8f8f8f6f7f8f8f6f6fff7f600f1f200f4fa00ff0025513efcf7f9fbf8f9f9f8f9f6f7f8f7f6f7fef7f500f1f300f40000ff001f419afdf8f2fcf9f3fbf7f2f9f6f2f7f6f3fdf1f200faf00000eb0000dd23418efdf9f3fcf8f3faf8f4f9f6f3f6f6f3fbf2f300f8f00000ec0000e3264284fcf8f3fbf9f5faf7f4f9f7f3f5f7f4fbf2f400f6f10000ec0000e8284279fcf8f4fbf9f6f9f8f4f8f7f5f6f6f4faf4f400f6f200feec0000ee2a436ffbf8f5fbf8f6f9f8f5f8f7f5f6f7f5f9f4f500f5f200feeb0000f52b4365fbf8f5fbf9f7f9f8f6f8f7f6f6f7f6f8f4f500f4f200feec0000fa2c435afbf8f7fbf9f7f9f8f7f8f7f6f6f7f7f7f5f500f3f300feef0000fd2e434ffbf8f7faf9f8f9f8f8f8f8f7f7f7f7f5f5f500f2f200fef60000ff2f4444fbf7f8faf9f9f9f8f8f8f8f8f7f7f7f4f5f500f2f200fefd0000002f443cfcf8f8faf8f9f9f8f9f7f8f8f7f8f8f4f5f300f1f800feff0000002e3092fbf9f2fcf9f4faf8f3f9f5f3f7f4f3f7fdf2fa00f10001eb00ffe1303186fcf9f4fbf9f4f9f7f4f9f6f4f7f5f3f6fbf4fa00f00001ec00ffe732327dfbf9f4faf9f5faf7f4f8f7f5f7f4f4f6faf4fa00f10001ec00ffec333373faf8f5fbf9f5f9f8f6f8f7f4f8f5f5f5f8f5fa00f10000ec0000f2343469faf8f6faf9f6f9f8f6f8f7f5f8f6f6f5f6f5fa00f10000eb0000f9343460fbf9f6faf9f7f9f8f6f8f7f6f8f6f6f4f5f6fa00f10000ed0000fd353556faf8f7faf9f7f9f9f7f8f7f7f8f6f6f4f4f6fa00f20000f20000fe35354bfbf9f8faf9f8f9f8f8f7f8f7f8f6f7f4f4f6fafff00000fa0000ff363641faf8f8fbf9f9f8f9f8f8f8f8f8f6f7f3f4f5fbfef4ff00fe000000363639fbf8f8faf9faf9f9f9f8f8f8f7f7f7f4f3f3fafefbff00ff000000"
	],
	
	"rgbToRgbC": [  // crop sRGB colors outside the CMYK color space
		3,3,8,
		"0000000e0f23050424110f1d070d1eff0c140c0f09030905dad370f2ff100bff23130b2106071f030b140b0d06050704e2f37de50103fd012500ff23130122110614150804070504c9118efefffff9001100002300002603012533fefe0b0100c22692070000f6ff0100002500002500002422ff1a25f6f7d62b84000000000000f80222eb022500ff2300012546fb0b0a0763000000040100fe011f010322ff0321fb03210205211af5590100000401ff020113000326ff0321010421ff031eb64130ff021701012605121e030b1d0d0e12040f07020906e7d470fcfc0f0001260a072301041e091210090d07030805ebf47bf7ff03ff002500012500ff241108110c0705050502e2108cff0101fe001300ff23ff002502012419fefe07ffffdf2692020100fe0103fbff25060126ffff240efe181bf8f8dc2b83000000030000f50223000125ff00240100252bfb09070763030100020100ff0121000321fe0321fe032101052118f5580301010300ff010113ff0225020524fe031ffe031ed2453402fd1503022302132202091e030f0e020e07fd0805f8d56b02fd1501ff25ff052603071f05120d000d06ff0705faf57a00ff05010025000125ff0025050710030703000504fa118affffffff001700002300002502012306fefe03ff00f6288ffeff00010006ff002501002601012405fe1710f9f9eb2c82ff0100000000fffe23ff002600012302002719fa06020c64010000010001010222000322ff0320fe0423ff042215f4520301010000ff030216ff0327000322020420ff031eec3d2f02fe18000a25fe0f2100071efe0f0cfd0f08fc09040bd67002fc13ff0124ff0023010723fb150afc0d07fd07040cf67901ff07ff0026000023ffff25ff070ffa0805fd04020b138600ff00ffff1b010024000024010122fbfdfefd000007288c010000ffff0b010126ffff2400002404ff1403fafcf82b7f0000ff010104ffff240100270000230100250ffc05fd0f62020100000008fe0121010422000322fd032200052410f34b0101000300ff02021a000329000322ff032001041e04453a01ff0cff0124fd0822fe0520f91308f60f07f908041cd67c02fe07ffff25000024fe0322f61a0af70c06f908041cf77e01fd03ff012601ff23000126f7070ef40703f904031a1283020000ffff20ff002201002600001ef40101f6000115258400ff00020012fe002501002501002400ff11fafdff05297801010000fe09000126ff0025010025ffff2408fe03fb155f01000001010fff012000032400042200042601042008f2420201010200fe010226fe02250304240004200104200f423c01000300ff25ff0124fdff1df01c08f20e06f7090629d98302fc0100fe25000123010323ed1908f00c06f708042af68401fe00010123000025000025f1070cef0704f5040329138301fe00010020000125000025fe001aed0405f2000020207d01000000ff19010124010127fefe22fc000ef3000211256f010000010217fffe21010026ff002401002600fefeff1f5900010000011b010220000224ff042501fe2402fe1700fc4100ffff02020700012a01032603052301032301051f183838020001fffd2501f923fd031fea2508ed0b05f2080439d98801fb00010224fffd22fe0523e91c09ed0904f2060339f98700fd0001ff22000124000025ed0a0ceb0704f30604330e8102000000ff21010025ff0025fa0219ea0605f002032b1c750100ff00ff20feff25020126000024f4020cf003041b1f6100000000ff20020226ffff2600012300ff20f400020c254800ff05000122010128ffff2200012500ff2500fe12fc06360201ff010124ff02260304230103240104230205210d2c2d00fe0901ff21fffd20000922f31c06e90c05f0080435e08500ff0b01ff1efefc20010623f31208ea0c05f1060334f88200ff0b00002000ff21fe0023fa0a0ee80905f1070432097afffe08010123fffe21ff0023000319ea0806f107052b136900000c000024ff0020ffff24ff0123f5040bee0505251c4f00ff0f000026ff0024ff0026feff23ff001bee040519222a00012101ff28000226000023fffe24fe0024f8000f04122aff001b010120010325000323030423020423010423"
	]
};
var SHPS = [
[
	"0001-0-bird",[
	["4b3c34","m208 16c45-11 39 70 20 88l-10 4c35-48 17-96-7-90-1 0-2-1-3-2zm-21 124c51-15 139-7 132 49-1 9-12 21-20 18l-2-2c10 3 19-10 20-17 3-62-109-51-143-39zm-50-65c19 4 40 19 27 82l9-10c4-46-8-68-31-72zm231-16c-203 0-186 174-368 151v15c161 25 194-164 364-162 3-2 4-4 4-4z"],
	["3c7040","m345 123c-21-10-14-53-61-43 3-1 26 9 30 23 0 1-8-13-30-21-3-1-14 3-16 4 6 31 67 33 77 37zm-75-123c13 29 12 58-26 66 14-4 21-26 25-39-4 10-13 29-20 31-7-27 14-40 21-58zm-181 100c-8 36-42 82 12 96-11-7-9-39-10-51 3 15 2 46 18 50 39-37-13-66-20-95zm141 87c-29 53-70 39-97 11 17-7 39-1 54 0-21-5-34-8-53-5 25-31 73 1 96-6zm-104-10c5-18 3-27-7-38 3-17 26-27 28-42 19 31 17 58-13 71 5-14 12-26 11-37-2 14-12 28-19 46zm83-91c-14 0-43 5-36 23 4-7 8-12 18-13-11 3-17 17-16 17 19 1 25-17 34-27zm69 89c-24-8-43-7-47-32 14 0 17 8 25 15-4-11-13-14-16-16 36 5 25 29 38 33z"],
	["b588c1","m189 40c-1 2-3 4-5 7 0 5-1 8-3 12-6 11-21 19-34 20-5 0-16-1-20-4-9-1-32-4-34-5-4 0-5 0-24 2 5-6 13-4 24-7-15-1-10-3 2-6 33-9 33-26 60-30 7-13 25-16 34 2 4 0 7 3 9 6-1 0-5 2-9 3z"]
]],
[
	"0001-0-bird2",[
	["ff7f2a","m296 0v62h39zm61 0v62h-39z"],
	["b588c1","m321 48c23 0 58 19 75 73 12 55 0 109-59 134-34 10-72 13-120-20-26-18-47-47-31-55 9-3 13 7 19 12-2-7-6-14 2-20 10-7 17 6 18 10 2 14 6 21 25 24 23-1 40-10 42-41-3-32-23-47-24-64-1-24 20-52 53-53z"],
	["74439e","m337 187c-8 15-20 17-33 17-11 0-20 1-11 20-7-8-15-15-25-10-11 6-6 23 1 29 15 15 41 13 54 0 14-16 16-35 14-56zm3-110c-30 1-53 4-25 19-46-13-6-21 25-19z"],
	["000000","m326 258l8 57-11 1zm-28 4l-2 56-10-1z"],
	["4b3c34","m0 272v64c63-40 119-40 175-16 30 10 54 19 103 18 44-1 76-16 127-13 38 4 77 7 96 52 0-11 1-29-27-49-10-8-34-16-90-19-88 0-84 24-198-16-68-29-132-43-186-21z"],
	["3c7040","m58 260c-14-13-31-21-38-52-5-20 12-26 23-10 16 29 13 44 15 62zm123 63c-14 13-31 22-38 52-5 21 12 26 23 10 16-29 13-43 15-62zm-121-63c19-11 40-17 53-46 9-20-11-28-27-14-24 27-21 42-26 60zm439 118c-20-1-37-6-64 10-18 11-10 27 9 23 32-8 40-21 55-33zm2 1c-7 18-19 32-13 63 3 21 23 19 26 0 6-32-6-45-13-63zm2-1c10 12 13 24 28 35 15 8 26-1 17-12-14-19-29-22-45-23z"]
]],
[
	"0000-1-flower",[
	["7a59a2","m468 470c-57 3-97 10-117 25-19 14-29 41-26 86 0 20 3 40 0 56 21-3 46 1 72 0 30-1 59-11 68-26 13-15 20-58 24-121-12-1-19-7-21-20zm-23 93c-10 20-20 28-30 27-14-2-14-18-5-41-22 9-35 8-41-3-3-13 5-22 21-29 26-11 51-19 75-22-2 24-10 47-20 68zm44-113c-3-58-9-98-24-118-14-19-40-30-85-27-20 0-40 2-56-1 3 20-2 46-1 72 0 30 9 59 24 68 15 13 58 21 121 26 1-12 8-19 21-20zm-94-26c-19-9-27-19-26-30 2-14 18-14 41-4-8-22-7-35 4-41 13-3 22 6 29 21 11 27 17 52 20 76-24-3-46-11-68-22zm113 46c58-2 98-8 118-23 19-14 30-40 28-85 0-20-2-40 1-56-21 3-46-2-72-1-30 0-59 9-69 24-13 15-21 58-26 120 12 2 19 8 20 21zm26-93c10-20 20-27 30-26 14 2 14 18 4 41 22-8 36-7 41 4 3 13-6 22-21 29-27 10-52 17-76 20 3-24 11-46 22-68zm-46 113c4 57 11 97 26 117 14 19 40 29 86 26 19-1 40-3 56 0-4-21 0-46-1-73 0-29-10-58-26-67-15-13-58-20-121-24-1 12-7 19-20 21zm94 23c20 10 28 20 27 30-2 14-18 14-41 5 9 22 8 35-3 41-13 3-23-5-30-21-11-26-18-51-21-75 24 2 46 10 68 20z"]
]],
[
	"0000-1-flower",[
	["d13777","m474 503l-17 25c-5 2-7 0-7-5l19-25-5-5c-76 29-132 59-150 92-17 43 8 75 58 54-11 59 49 70 78 26 17-16 27-69 32-160l-8-2zm-35 60c-8 0-15-7-15-15 0-9 7-16 15-16 8 0 15 7 15 16 0 8-7 15-15 15zm23-88l-30-8c-3-4-2-7 3-9l30 11 3-6c-51-64-97-107-133-115-47-3-70 31-35 72-59 8-51 68 1 83 20 10 73 4 161-20v-8zm-68-15c-3-8 2-16 10-19 8-3 16 2 19 10 3 8-2 16-10 19-8 3-17-2-19-10zm90-5l-1-31c3-5 6-4 9 0v32l6 1c45-68 72-125 68-163-12-45-51-56-79-10-26-53-81-28-79 26-3 23 19 71 69 148l7-3zm-7-70c7-5 17-3 22 4 5 7 3 16-3 21-7 5-17 4-22-3-5-7-3-17 3-22zm34 85l28-11c6 2 6 4 3 8l-30 10 1 6c79 22 141 30 175 14 40-25 38-65-14-78 43-41 1-85-49-66-23 3-62 40-119 111l5 6zm64-28c6 5 8 14 3 21-5 7-15 9-21 4-7-5-9-15-4-22 5-7 15-8 22-3zm-70 57l19 24c0 6-3 8-7 6l-19-26-6 3c4 82 16 144 41 171 37 30 74 16 70-38 53 28 82-25 48-67-10-21-57-47-142-79l-4 6zm46 53c-3 8-11 12-19 9-8-2-13-11-10-19 2-8 11-12 19-10 8 3 13 11 10 20z"]
]],
[
	"0000-1-flower",[
	["ffac42","m646 471c0-25-20-45-45-45-2 0-4 0-6 1 1-1 3-3 4-4 17-17 17-45 0-63-18-17-46-17-63 0-2 1-3 3-4 4 0-1 0-3 0-5 0-24-20-44-44-44-25 0-45 20-45 44 0 2 0 4 0 6-1-1-2-2-3-3-18-18-46-18-63 0-18 17-18 45 0 63 1 1 3 2 4 4-2-1-3-1-5-1-25 0-45 20-45 45 0 25 20 45 45 45 2 0 4-1 6-1-1 1-3 2-4 4-17 17-17 45 0 63 18 17 46 17 63 0 2-2 3-3 4-5 0 2 0 4 0 5 0 25 20 45 45 45 24 0 44-20 44-45 0-2 0-4 0-5 1 1 2 2 3 3 18 18 46 18 63 0 18-17 18-45 0-63-1-1-3-3-4-4 2 0 3 1 5 1 25 0 45-20 45-45zm-157 81c-45 0-80-36-80-80 0-44 35-80 80-80 44 0 80 36 80 80 0 44-36 80-80 80z"]
]],
[
	"0000-1-flower",[
	["d04040","m691 424c-1-55-11-94-31-121-26 17-59 58-92 103v-79c10-1 17-10 17-21 0-12-9-22-21-22-12 0-22 10-22 22 0 11 8 20 18 21v79h-1c-19-47-37-95-58-115-26 28-48 69-68 116l-2-1v-79c10-1 17-10 17-21 0-12-9-22-21-22-12 0-22 10-22 22 0 11 7 20 18 21v77c-33-41-63-78-82-96-45 93-42 181 19 259 36 46 83 72 140 71 124-2 194-114 192-214zm-302 119c-19-29-10-45 10-39 40 14 71 60 89 109-33-13-74-33-99-70zm92-63c7-35 24-39 34-21 18 38 9 93-14 140-14-32-29-76-20-119zm143 43c-14 40-59 72-109 90 13-33 33-75 70-99 29-20 44-11 39 9z"]
]],
[
	"0000-1-flower",[
	["ec7272","m447 475c5-25 5-37-10-52-15-16-30-11-47-40 8 35 31 32 43 51 12 19 13 40 14 41zm48-29c25-7 34-13 40-34 7-22-6-32 11-61-26 25-13 43-23 63-10 20-28 31-28 32zm50 27c19 17 29 22 50 17 22-5 25-21 58-22-34-9-43 11-66 12-22 2-41-8-42-7zm4 60c-6 25-6 36 10 52 15 16 30 11 47 39-9-34-31-32-43-51-12-18-13-39-14-40zm-45 29c-24 8-34 13-40 34-6 22 6 32-10 61 25-25 12-43 22-63 10-19 28-31 28-32zm-45-26c-19-17-29-23-50-18-22 6-25 21-58 22 34 9 43-11 66-12 22-1 40 8 42 8z"],
	["333333","m534 455c50-40 45-97 43-120-3-20 8-31 8-31 0 0-17 4-24 8-7 4-41 21-61 51-21 29-7 74-14 93-7 20-34 29-34 29 0 0 19-11 23-31 4-20-15-52 7-89 23-37 83-73 115-71 15 1-6 4-10 22-4 17 6 57-3 88-10 36-51 52-50 51zm25 51c60 24 107-9 126-23 16-12 31-8 31-8 0 0-12-12-19-16-7-5-40-25-75-28-35-3-68 31-88 34-21 4-42-14-42-14 0 0 19 10 38 4 19-7 38-39 81-38 43 1 105 35 119 64 7 14-6-3-24 2-17 6-46 33-78 41-36 10-70-18-69-18zm-35 46c10 63 62 88 83 97 18 8 22 23 22 23 0 0 5-17 5-25 0-8 2-46-13-78-15-32-61-44-74-60-13-15-8-43-8-43 0 0 0 22 15 35 15 13 53 13 73 51 21 38 23 108 5 135-9 13-1-7-15-20-12-11-51-23-74-46-26-27-19-70-19-69zm-57-6c-50 39-46 97-43 119 2 21-9 32-9 32 0 0 17-4 24-8 7-5 42-22 62-51 20-29 7-75 14-94 7-20 33-29 33-29 0 0-18 12-22 31-4 20 14 52-8 89-22 37-82 74-114 71-16-1 5-4 9-22 4-17-5-56 4-88 9-35 50-52 50-50zm-25-51c-59-23-106 9-125 23-16 12-31 8-31 8 0 0 12 13 19 17 7 4 39 25 75 28 35 3 68-32 88-35 20-4 42 15 42 15 0 0-20-11-39-4-19 6-37 38-80 37-43-1-105-34-119-63-7-14 6 3 24-3 17-5 46-33 77-41 36-9 71 18 69 18zm34-46c-9-63-61-88-82-97-19-8-23-23-23-23 0 0-5 17-5 25 0 8-2 46 13 79 15 32 61 43 74 59 14 16 9 43 9 43 0 0-1-22-16-35-15-13-52-13-73-51-21-38-23-108-5-135 9-13 1 7 15 20 13 11 51 23 74 46 26 27 20 70 19 69z"]
]],
[
	"0000-0-hearts",[
	["d17070","m415 584c-2 1-4 2-6 3-17 9-20 33-14 46 6 14 19 30 55 35 35 6 37 13 44 22-3-11-7-17 13-47 20-30 17-50 11-64-6-13-25-27-43-21-8 3-24 8-27 28-13-8-25-5-33-2z"],
	["6bcc6b","m595 451c-2-2-5-3-7-3-25-9-51 9-59 27-8 18-13 45 13 85 26 41 21 49 17 63 9-12 12-21 59-28 48-6 66-28 74-45 8-18 5-49-18-62-9-6-29-16-52-2-3-21-16-30-27-35z"],
	["5c5cc2","m341 362c-3 2-6 4-9 6-28 17-31 56-20 78 11 22 33 48 93 55 60 7 63 19 75 33-5-18-12-28 19-79 32-51 25-85 15-107-11-23-44-44-74-33-13 5-39 16-43 49-23-13-42-8-56-2z"]
]],
[
	"0000-0-anchor",[
	["2a3b66","m495 315c-5 0-7 3-6 8 2 5 13 3 13-3 0-3-1-4-5-5-1 0-1 0-2 0zm1-12c13 0 25 17 18 24-3 3-1 18 3 21 2 2 14 4 29 6 24 3 26 3 32 0 10-7 14-3 14 15 0 16-4 21-12 16-4-2-10-2-28-1-28 3-33 5-35 13-2 7 0 118 3 157 2 29 5 45 10 52 4 4 25 11 35 11 19-1 42-15 70-45 4-4 6-6 9-9-11-4-28-6-28-6l59-24c0 0-4 72-6 76-2 2-5-18-11-32-1 2-1 3-2 5-28 56-53 78-91 82-20 2-44 8-51 11-2 2-7 7-10 13-3 5-7 10-8 10-2 0-6-5-9-10-3-6-7-11-10-13-6-3-30-9-50-11-36-4-60-24-87-73-5 13-8 30-9 28-2-4-6-75-6-75l59 24c0 0-16 1-27 5 28 29 51 43 69 44 11 0 32-7 35-11 5-7 9-23 11-52 2-39 4-150 3-157-2-8-7-10-35-13-18-1-24-1-28 1-9 5-12 0-12-16 0-18 3-22 14-15 5 3 7 3 32 0 14-2 27-4 29-6 3-3 6-18 3-21-8-7 5-24 18-24z"]
]],
[
	"0000-1-leaf",[
	["fbb600","m642 726l-9-3-1-16-41-76-21-49-44-61 11 26c-2 32-20 51-36 72l-15-17-72 32c-2-28-35-25-68-23l48-54c12-10 7-18-8-25l-67-13c18-11 13-26 1-41 6-14-18-28-33-42 16 0 37 5 43-4 16 2 29 2 29-17 18 13 38 16 58 17l25 8c-5-22-25-24-36-68-5-2-11-5-17-17 28 8 19-16 17-32 10-11 21-20 11-47 16 19 27 21 35 18 27 27 38 19 44 0 7 28 14 35 21 44 5 15 13 33 13 41 16 23 21 10 25-1l23-45c28 0 50-29 74-53-6 26-8 47 5 49-8 27 1 45 22 55-13 8-23 31-34 48-18 25 8 19 16 25 31 3 37 16 54 24-18 4-37 7-46 28-13 14-14 24-3 30-7-2-7 3-23-8-13 4-30 12-35 8-10-4-14 3-18 14 0 13 4 11 6 16-28 6-45-26-65-50l44 58 22 51 42 80z"]
]],
[
	"0000-1-acorn",[
	["a05a2c","m506 453c-56-27-93-31-108-9-24 36-24 89-14 129 7 29 23 52 46 72 21 13 57 9 79 2 45-14 78-42 103-82 23-38-21-65-47-83-8-6-50-25-59-29z"],
	["502d16","m640 524c-1 15-17 16-17 16 4-18-16-36-40-52-36-23-76-43-113-54-31-8-58-17-70 3 0 0-9-13 0-23 34-44 98-58 151-38 4-27 32-59 46-55 15 5 24 25 23 29-1 4-26 2-36 18-4 7-7 14-9 19 44 25 74 73 65 137z"]
]],
[
	"0000-0-skull",[
	["808080","m396 410c2 5 2 10 2 14l22 13c13-33 45-55 81-55 37 0 68 22 81 53l20-11c0-5 1-9 2-14 5-18 18-31 29-28 10 2 15 20 10 38 0 1-1 1-1 2 1 0 1 0 2 0 18 5 31 18 28 28-3 11-20 15-39 10-5-1-9-3-13-5l-31 18c-1 18-7 34-17 47l35 20c4-2 8-4 13-5 19-5 36 0 39 10 3 11-10 23-29 28 0 1-1 1-1 1 0 0 0 1 0 1 5 19 1 36-10 39-10 3-23-10-28-29-1-5-2-9-2-14l-24-14c-1 35-29 62-64 62-35 0-63-28-64-62l-25 15c-1 4-1 8-2 13-5 19-18 32-29 29-10-3-15-21-10-39 0-1 0-1 1-1-1-1-1-1-2-1-18-5-31-17-28-28 3-11 20-15 39-10 4 1 9 3 13 5l36-21c-9-12-15-28-16-44l-34-20c-4 2-8 4-13 5-18 5-36 1-39-10-2-10 10-23 29-28 0 0 1 0 1 0 0-1 0-1 0-2-5-18-1-36 10-39 11-2 23 10 28 29zm67 29c-18 0-32 14-32 31 0 18 14 32 32 32 17 0 31-14 31-32 0-17-14-31-31-31zm77 0c-18 0-32 14-32 31 0 18 14 32 32 32 17 0 31-14 31-32 0-17-14-31-31-31zm-57 89h35l-18-25z"]
]],
[
	"0000-0-ghost",[
	["e6e6e6","m653 486c0 88 36 111 36 152 0 23-49 6-69 18-19 10-11 26-37 36-20 8-45-26-71-26-22 0-61 29-79 20-18-9-17-40-45-42-21-3-75 27-75 4 0-29 33-60 33-162 0-98 69-178 154-178 84 0 153 80 153 178zm-204-90c-21 0-37 19-37 43 0 23 16 43 37 43 16 0 29-12 35-28 5 16 19 28 35 28 20 0 37-20 37-43 0-24-17-43-37-43-16 0-30 11-35 27-6-16-19-27-35-27zm33 109c-41 0-17 55 0 55 21 0 42-55 0-55z"],
	["000000","m526 446c0 9-7 16-16 16-9 0-16-7-16-16 0-9 7-16 16-16 9 0 16 7 16 16zm-51 0c0 9-7 16-16 16-9 0-17-7-17-16 0-9 8-16 17-16 9 0 16 7 16 16z"]
]],
[
	"0111-0-pines",[
	["e9e9e9","m0 946c0 0 54 14 99-2 50-17 83 10 106 12 40 4 93-16 177 18 53 21 96-17 156-18 33-1 59 13 93 12 32-1 70-30 118-24 56 6 102 16 144 2 57-18 107 0 107 0v54h-1000z"],
	["437a26","m119 801c1 0 29 58 29 58l-11-6c0 0 18 37 18 38 1 1-17-4-15-3 1 0 31 37 31 37l-45-1-1 19c0 0-20 1-19 1 1 0 0-20 0-20l-45 1 32-39-16 5 23-37-11 6c0 0 30-59 30-59zm167 70c0 0 17 34 17 34l-7-3c0 0 11 22 11 22 0 1-10-2-10-2 1 0 19 22 19 22h-27v11c0 0-12 1-11 1 0 0 0-12 0-12h-27l19-23-10 3 14-22-6 4c0 0 17-35 18-35zm240-8c0 0 20 40 20 40l-8-4c0 0 12 25 12 26 0 1-11-3-10-3 0 0 21 26 21 26l-31-1-1 13c0 0-13 1-12 1 1 0 0-14 0-14l-31 1 22-27-11 4 16-26-8 4c0 0 21-40 21-40zm205-22c0 0 21 42 21 42l-8-4c0 0 13 28 13 29 1 0-12-3-11-3 1 0 23 27 23 27h-33l-1 14c0 0-14 0-14 0 1 1 0-14 0-14h-33l24-29-12 5 17-28-8 4c0 0 22-43 22-43zm158-15c0 0 25 50 25 50l-10-5c0 0 16 33 16 34 0 1-14-4-13-3 1 0 27 32 27 32l-40-1v17c0 0-17 1-16 1 1 0 0-18 0-18l-40 1 28-34-14 5 20-33-10 5c0 0 27-51 27-51z"]
]],
[
	"0111-0-flowers",[
	["8cae40","m182 866c-22 13-36 37-47 63v-85c42-2 93-13 95-48 1-26-23-31-48-17-22 13-36 37-47 64v-130c0-2-1-3-3-3-2 0-4 1-4 3v128c-11-26-25-50-46-62-25-15-49-10-48 16 2 35 52 46 94 49v86c-11-27-25-50-46-63-25-14-49-9-48 17 2 35 52 46 94 48v77c0 1 2 3 4 3 2 0 3-2 3-3v-78c42-3 93-13 95-49 1-26-23-31-48-16zm265 38c-17-6-35 0-53 12v-55c19 12 37 18 53 12 11-5 11-21 0-25-17-7-35 0-53 11v-71c0-1-1-2-3-2-2 0-3 1-3 2v71c-18-12-36-18-52-11-11 4-11 20 0 25 16 6 34 0 52-11v53c-18-11-36-17-52-11-11 5-11 21 0 25 16 7 34 1 52-11v91c0 1 1 2 3 2 2 0 3-1 3-2v-91c19 12 37 18 53 11 11-4 11-20 0-25zm215 39c-12 11-21 29-28 50v-79c25-7 46-19 58-41 15-27-6-37-30-14-12 11-21 29-28 50v-91c0-2-2-3-3-3-2 0-3 1-3 3v90c-7-21-16-38-28-49-24-23-45-13-30 14 12 22 33 34 58 41v78c-7-21-16-38-28-49-24-23-45-13-30 14 12 21 33 33 58 41v11c0 1 1 2 3 2 1 0 3-1 3-2v-11c25-7 46-20 58-41 15-27-6-37-30-14zm230-101c-17 15-30 40-42 70v-90c24-5 46-17 58-44 11-23-12-27-31-9-11 10-20 27-27 46v-78c0-1-2-2-3-2-2 0-3 1-3 2v78c-8-20-16-36-27-46-19-18-42-14-32 8 12 27 35 40 59 45v90c-12-30-26-55-43-70-29-26-64-20-48 12 19 40 53 57 91 64v91c0 1 1 2 3 2 1 0 3-1 3-2v-91c37-7 72-24 91-64 16-32-19-38-49-12z"],
	["d13777","m125 603l-10 14c-3 2-5 1-4-2l11-15-3-3c-44 17-76 34-87 53-10 25 4 44 33 32-6 34 29 40 46 14 9-9 15-39 18-92l-4-1zm-21 35c-5 0-9-4-9-9 0-5 4-9 9-9 5 0 9 4 9 9 0 5-4 9-9 9zm13-51l-17-5c-2-3-1-4 2-5l17 6 2-3c-29-37-56-63-77-67-27-1-40 18-20 42-34 5-30 39 0 48 12 6 43 2 94-12v-4zm-39-9c-1-5 1-10 6-11 4-2 9 1 11 6 1 4-1 9-6 11-4 1-9-1-11-6zm52-3v-18c1-3 3-2 5 0v18l3 1c26-39 42-72 39-94-6-26-29-33-45-6-15-31-47-16-46 15-2 13 11 41 40 86l4-2zm-4-40c4-3 10-2 13 2 3 4 2 9-2 12-4 3-10 2-12-2-3-4-3-9 1-12zm20 49l16-7c3 1 4 3 2 5l-18 6 1 3c46 13 82 18 102 9 22-15 22-38-9-46 25-24 1-49-28-38-13 2-36 23-69 64l3 4zm37-17c4 3 4 9 2 13-3 4-9 5-13 2-4-3-5-9-2-13 3-4 9-4 13-2zm-41 34l11 14c0 3-1 4-4 3l-11-15-3 2c2 47 9 83 24 99 21 17 43 9 40-23 31 17 47-14 28-38-6-12-33-27-82-46l-3 4zm27 30c-2 5-7 7-11 6-5-2-7-7-6-12 2-4 7-7 11-5 5 1 7 6 6 11zm207 60c-33 2-56 6-67 15-12 8-18 23-15 50 0 11 1 23 0 32 11-2 26 0 41 0 18-1 34-6 40-15 7-9 11-34 13-70-7-1-11-4-12-12zm-13 54c-6 12-12 16-18 16-8-1-8-10-2-24-13 5-21 5-24-2-2-7 3-12 12-17 15-6 29-10 43-12-1 14-5 27-11 39zm25-65c-1-34-5-57-13-68-9-12-24-18-50-16-11 0-23 1-32-1 2 12-1 27-1 42 0 17 6 34 14 39 9 8 34 13 70 16 1-8 5-12 12-12zm-54-15c-11-6-16-11-15-17 1-9 10-8 24-3-5-13-4-20 2-24 7-1 13 4 17 13 6 15 10 30 11 43-13-1-26-6-39-12zm65 26c34-1 57-5 68-13 12-8 18-23 17-49 0-12-2-23 0-32-12 1-26-2-42-1-17 0-33 5-39 14-8 8-12 33-15 69 7 1 11 5 11 12zm15-53c6-12 12-16 18-16 8 2 8 11 2 24 13-5 21-4 24 2 1 8-4 13-13 17-15 6-29 10-43 12 1-14 6-27 12-39zm-26 65c2 33 6 56 15 67 8 12 23 18 49 15 12 0 23-1 33 0-2-11 0-26 0-41-1-18-6-34-15-40-9-7-34-11-70-13-1 7-5 11-12 12zm54 13c11 6 16 12 16 18-2 8-11 8-24 2 5 13 4 21-2 24-7 2-13-3-17-12-6-15-11-29-12-43 13 1 26 5 39 11zm280 0c0-15-12-26-26-26-1 0-2 0-3 0 0-1 1-1 2-2 10-10 10-26 0-37-10-10-27-10-37 0 0 1-1 2-2 3 0-1 0-2 0-3 0-14-11-26-26-26-14 0-25 12-25 26 0 1 0 2 0 3-1 0-1-1-2-2-10-10-27-10-37 0-10 10-10 27 0 37 1 1 2 1 3 2-1 0-2 0-3 0-14 0-26 11-26 26 0 14 12 26 26 26 1 0 2 0 3-1 0 1-1 2-2 2-10 10-10 27 0 37 10 10 27 10 37 0 1-1 1-2 2-3 0 1 0 2 0 3 0 14 11 26 26 26 14 0 25-12 25-26 0-1 0-2 0-3 1 1 1 1 2 2 10 10 27 10 37 0 10-10 10-26 0-37-1 0-2-1-3-2 1 0 2 0 3 0 14 0 26-11 26-25zm-91 46c-26 0-46-20-46-46 0-25 20-46 46-46 26 0 46 21 46 46 0 26-20 46-46 46zm327-160c-1-32-7-55-18-70-15 9-35 33-53 59h-1v-45c6-1 11-6 11-13 0-6-6-12-13-12-7 0-12 6-12 12 0 7 4 12 10 13v45c-12-27-22-55-34-66-15 16-28 40-40 67h-1v-46c6-1 10-6 10-13 0-6-5-12-12-12-7 0-13 6-13 12 0 7 5 12 10 13v44c-18-23-36-45-47-56-26 54-24 105 11 150 21 27 48 42 81 41 72-1 113-66 111-123zm-175 69c-11-18-6-26 6-23 23 8 41 34 51 63-19-7-43-19-57-40zm53-37c4-20 14-22 20-12 11 22 5 54-8 81-8-19-17-44-12-69zm83 25c-8 23-34 42-63 52 7-19 19-43 40-57 17-12 26-7 23 5z"]
]],
[
	"1101-1-confetti",[
	["e789ff","m170 439c-1-1-111-69-62-139 44-62 190-24 210 37 20 61-53 43-33 21 27-30-100-111-164-51-49 46 50 133 49 132zm148-101c18 61-56 70-134 8-46-37-111-109-72-172 55-86 233-59 265 48 16 54-81 38-42 14 40-24-99-125-180-53-82 71 110 197 130 175 27-30 33-20 33-20zm59-116c17 54-59 66-134 14-56-39-97-116-42-180 53-61 164-30 206 12 0 0 7 26-29 3-34-21-120-40-157 18-43 65 76 171 115 146 38-24 41-13 41-13zm29-152c46 45 26 119-82 45-110-76-1-200-2-200-2 0-93 123 9 185 108 66 82-5 46-28-34-21-13-44 29-2zm-60 335l23 13-13 23-23-13zm167-107l23 13-13 23-23-13zm378-207l23 13-13 23-23-13zm-867 32l23 13-13 23-23-13zm640-90l23 13-13 23-23-13zm246 449l23 13-13 23-23-13z"],
	["666666","m919 442c-2 1-117 68-155-10-34-68 73-182 137-171 64 11 12 68 2 40-14-39-148 37-126 123 17 66 143 18 142 18zm-18-181c63 13 35 84-59 125-55 24-152 49-188-16-50-91 62-238 173-217 56 11-6 91-8 44-2-47-160 31-137 138 24 108 231-6 221-34-14-39-2-40-2-40zm-74-108c57 10 30 85-53 128-63 32-152 32-181-48-29-76 54-162 112-179 0 0 27 6-11 28-36 20-95 88-62 149 37 70 190 13 187-34-3-47 8-44 8-44zm-121-99c63-20 119 33 0 95-123 64-179-93-180-92 0 2 64 143 170 80 111-67 36-77-2-55-36 20-46-9 12-28zm-344 274l21 12-12 21-21-12zm-310-139l21 12-12 21-21-12zm457-70l21 12-13 21-21-12zm403-103l21 12-12 21-21-12zm-283 364l21 12-12 21-21-12zm-552 34l21 12-12 21-21-12zm163-338l21 12-12 21-21-12z"]
]],
[
	"1101-1-branch",[
	["7f500b","m144-14c0 0 5 2 6 2 0 0-44 34-64 87-23 62 7 118-17 163l-5-2c25-62-11-90 16-164 19-53 64-86 64-86zm136-4c1 0-4-2-4-2 0 0 6 43-12 84-20 49-68 65-79 104l4 2c20-50 55-47 80-104 19-41 11-84 11-84zm149 13c0 0 5 1 5 1 1 0-29 32-38 76-10 52 19 92 6 131l-4-1c12-52-19-70-7-132 8-44 38-75 38-75zm85-2c0 0 5-5 5-5 1 0 13 62 58 108 53 55 126 54 161 101l-5 4c-52-57-98-35-162-100-45-47-57-108-57-108zm152-60c0-1-3 2-4 3 0 0 42 12 72 46 34 40 29 90 59 117l3-3c-36-39-18-70-59-118-29-34-71-45-71-45zm270 59c0 0-4-1-5-1 0 0 16 41 7 85-11 51-54 78-57 118l5 1c9-53 44-57 57-119 9-44-7-84-7-84z"],
	["5c7f0b","m119 6c2 10-6 25-38 27-23 1-54-6-54-6 0 0 26-22 43-28 23-8 47-3 49 7zm5 2c8-7 27 4 41 25 14 21 15 54 15 54 0 0-27-12-41-27-17-19-24-46-15-52zm-46 66c4 9-2 23-30 29-21 5-50 2-50 2 0 0 21-24 35-31 20-10 42-9 45 0zm5 1c7-7 25 1 41 18 15 17 20 47 20 47 0 0-27-8-40-19-19-16-28-38-21-46zm-11 77c3 7 0 20-24 27-18 6-42 6-42 6 0 0 16-22 27-29 16-11 35-11 39-4zm4 1c5-7 22-2 36 12 14 13 21 38 21 38 0 0-23-4-36-13-17-12-27-30-21-37zm-3 53c2 7-2 18-24 22-15 4-37 2-37 2 0 0 16-18 27-24 14-7 31-6 34 0zm3 1c5-5 19 0 31 13 11 13 15 35 15 35 0 0-20-5-30-14-14-11-21-28-16-34zm-6 25c8 4 6 20-4 37-10 17-33 28-33 28 0 0 0-23 6-37 7-19 23-32 31-28zm215-229c-7 5-11 18 6 36 13 13 34 24 34 24 0 0-2-27-9-39-8-17-25-26-31-21zm-4-2c-1-8-18-11-37-6-20 6-39 25-39 25 0 0 23 7 39 5 20-3 39-15 37-24zm-11 64c-6 4-11 15 2 34 9 13 27 26 27 26 0 0 1-25-3-37-6-16-19-27-26-23zm-3-1c0-8-15-13-33-11-18 3-37 18-37 18 0 0 19 9 33 9 19 0 37-8 37-16zm-36 52c-6 3-11 12-1 29 7 12 21 25 21 25 0 0 3-22 0-32-3-15-14-25-20-22zm-3-2c1-6-11-12-27-11-15 0-33 12-33 12 0 0 16 9 28 11 16 1 32-5 32-12zm-27 34c-5 3-9 12 1 26 7 10 20 20 20 20 0 0 1-19-2-28-4-12-14-21-19-18zm-3-1c0-6-11-10-24-8-14 2-29 13-29 13 0 0 15 7 26 7 14 1 27-6 27-12zm-10 18c-6-2-15 9-18 25-3 15 3 34 3 34 0 0 13-14 18-26 6-15 4-32-3-33zm227-155c2 8-2 21-26 26-18 3-42 1-42 1 0 0 17-21 30-28 16-9 35-7 38 1zm3 1c6-7 22 0 35 16 13 16 17 42 17 42 0 0-22-7-34-17-16-14-24-35-18-41zm-27 58c3 7 1 20-20 27-16 6-38 7-38 7 0 0 13-22 24-29 14-10 31-11 34-5zm4 1c4-7 19-2 33 10 13 12 20 36 20 36 0 0-21-3-33-11-15-11-25-28-20-35zm0 63c3 6 2 17-16 25-12 6-31 9-31 9 0 0 10-19 18-27 11-10 25-12 29-7zm3 1c3-6 16-4 29 6 12 9 20 29 20 29 0 0-18-2-29-7-14-8-24-22-20-28zm3 43c3 5 1 15-15 21-12 4-28 5-28 5 0 0 10-16 17-22 11-8 24-9 26-4zm3 1c4-5 15-2 25 7 10 9 16 27 16 27 0 0-16-2-25-8-12-8-19-21-16-26zm-2 20c6 3 7 16 1 31-6 15-22 26-22 26 0 0-3-19 0-31 4-16 15-28 21-26zm117-175c12 3 24 19 9 52-10 24-33 50-33 50 0 0-10-38-8-58 3-27 21-48 32-44zm4-4c-2-12 19-25 48-27 29-2 65 14 65 14 0 0-27 21-50 26-29 7-60 0-63-13zm47 81c11 2 24 15 15 47-6 23-23 50-23 50 0 0-14-34-15-52 0-25 13-47 23-45zm4-3c-4-11 13-25 39-31 26-6 60 5 60 5 0 0-21 22-41 30-25 9-54 6-58-4zm75 52c10 1 21 11 17 39-4 20-16 44-16 44 0 0-15-27-17-43-2-21 7-40 16-40zm3-3c-4-9 10-23 31-30 22-7 51 0 51 0 0 0-16 21-32 29-21 10-45 10-50 1zm55 32c8 1 17 11 11 35-4 17-17 37-17 37 0 0-11-25-11-39-1-18 9-34 17-33zm3-3c-3-8 10-19 29-24 20-4 45 4 45 4 0 0-16 17-31 22-19 8-40 6-43-2zm22 19c8-5 25 5 38 24 12 19 13 48 13 48 0 0-25-12-37-26-16-17-22-41-14-46zm-45-256c1 8 12 17 35 9 17-6 37-20 37-20 0 0-26-9-40-9-18 1-34 11-32 20zm-3 2c-8-2-18 12-22 32-3 19 7 45 7 45 0 0 15-18 20-33 7-19 3-41-5-44zm53 37c1 8 9 18 31 14 16-3 36-14 36-14 0 0-22-11-35-13-17-2-33 6-32 13zm-3 3c-7-4-18 7-23 25-6 17 0 41 0 41 0 0 16-13 23-26 8-17 8-37 0-40zm32 55c0 6 6 15 26 13 14-1 31-8 31-8 0 0-18-12-28-14-15-3-29 2-29 9zm-3 2c-5-4-16 5-22 19-6 14-3 35-3 35 0 0 15-10 22-20 8-14 9-31 3-34zm19 39c1 6 7 13 24 10 12-2 26-10 26-10 0 0-16-9-26-10-12-1-24 4-24 10zm-2 2c-5-3-14 6-18 19-4 13 0 31 0 31 0 0 13-10 17-20 7-13 6-28 1-30zm12 16c-4 6 2 18 15 28 12 9 32 11 32 11 0 0-7-17-16-26-11-12-27-18-31-13zm153-83c-6 7-7 20 14 34 15 10 38 17 38 17 0 0-8-26-17-37-12-14-30-20-35-14zm-4 0c-3-8-20-8-38 2-18 9-32 32-32 32 0 0 23 2 38-3 20-7 35-23 32-31zm3 64c-6 5-9 18 8 33 12 11 32 20 32 20 0 0-4-24-10-35-9-15-25-23-30-18zm-4 0c-2-8-17-10-34-4-17 6-33 25-33 25 0 0 21 5 35 3 18-4 34-17 32-24zm-24 58c-5 4-9 14 4 29 10 10 26 20 26 20 0 0-2-22-6-31-7-14-19-22-24-18zm-3-1c-1-7-14-9-29-5-15 3-30 18-30 18 0 0 17 6 29 5 16-2 30-11 30-18zm-20 39c-5 4-6 13 6 25 9 8 24 15 24 15 0 0-3-18-8-27-6-11-18-17-22-13zm-3-1c-1-5-13-7-26-2-13 4-25 19-25 19 0 0 16 3 26 1 14-2 26-12 25-18zm-6 20c-7 0-13 12-13 28 0 16 10 33 10 33 0 0 10-17 12-29 3-16-3-32-9-32z"]
]],
[
	"1101-1-sticks",[
	["ec7272","m260 148l37 32-11 12-37-32zm-146-117l47 16-6 16-46-16zm817 60l-29-39 13-10 30 39zm-220-72l35-34 12 12-35 34zm101 142l-30-39 13-10 30 39zm-423-127l35-34 12 12-35 34zm42 175l34-34 12 11-35 35zm-149-119v-49h17v49zm-224 143l-29-39 13-10 30 39zm516-175l47 16-6 16-46-16z"],
	["0000ff","m722 208l11-47-16-4-11 48zm121-196l-46 16 5 16 47-16zm-812 62l29-39-13-10-29 39zm189-53l-35-34-12 12 35 34zm-80 145l30-39-13-10-30 39zm418-18l-35-34-12 12 35 34zm4-139l-46 16 5 16 47-16zm135 96l29-39-13-10-29 39zm264 75l29-39-13-10-29 39zm-562-83l-46 16 5 16 47-16z"]
]],
[
	"1101-1-dots",[
	["ec7272","m154 47c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm118 117c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm257-116c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm167 53c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm233-10c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18z"],
	["0000ff","m66 122c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm243-67c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm476 125c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm-326-33c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18zm352-99c-10 0-18-8-18-18 0-10 8-18 18-18 10 0 18 8 18 18 0 10-8 18-18 18z"],
	["88a500","m389 224c0 0 21 6 21 6 0 0-21-6-21-6z"]
]],
[
	"1101-1-strips",[
	["ffc88c","m-40 0h84l93 99h-84zm336 0h84l93 99h-84zm336 0h84l93 99h-84z"],
	["88a500","m128 0h84l93 99h-84zm336 0h84l93 99h-84zm336 0h84l93 99h-84z"],
	["88a500","m407 217c0 0 21 6 21 6 0 0-21-6-21-6z"]
]],
[
	"1101-1-circs",[
	["ec7272","m61 209c-34 0-61-28-61-62 0-34 27-61 61-61 35 0 62 27 62 61 0 34-27 62-62 62zm490 0c-34 0-62-28-62-62 0-34 28-61 62-61 34 0 61 27 61 61 0 34-27 62-61 62z"],
	["217995","m303 209c-34 0-62-28-62-62 0-34 28-61 62-61 34 0 61 27 61 61 0 34-27 62-61 62zm496 0c-34 0-61-28-61-62 0-34 27-61 61-61 35 0 62 27 62 61 0 34-27 62-62 62z"],
	["88a500","m530 273c0 0 21 6 21 6 0 0-21-6-21-6z"]
]],
[
	"1101-1-squares",[
	["014ea7","m0 120h124v124h-124zm497 0h124v124h-124z"],
	["fc54ff","m249 120h124v124h-124zm497 0h124v124h-124z"],
	["88a500","m389 354c0 0 21 6 21 6 0 0-21-6-21-6z"]
]],
[
	"1101-0-christmas",[
	["014ea7","m255 480c-77 0-139-62-139-139 0-77 62-139 139-139 77 0 139 62 139 139 0 77-62 139-139 139zm0-248c-19 0-34-15-34-34 0-19 15-34 34-34 19 0 34 15 34 34 0 19-15 34-34 34zm-4-384h9v400h-9z"],
	["ff9518","m746 623c-77 0-139-62-139-139 0-77 62-139 139-139 77 0 139 62 139 139 0 77-62 139-139 139zm1-247c-19 0-34-15-34-34 0-19 15-34 34-34 19 0 34 15 34 34 0 19-15 34-34 34zm-5-384h9v400h-9z"]
]]
];


var PMRK = [  // Benchmark results
	// 0: desktop, 1: laptop, 2: tablet, 3: phone
	[0, "Ryzen 9 7900X + RTX 3080 Ti", 1411, 13059],
	[0, "Raspberry Pi 5"   ,  370,  17],
	[0, "Raspberry Pi 400" ,  150,   6],
	[0, "Mac Mini M4 (Base)",1580,2023], 
	[0, "Mac Mini M4 (Pro)" ,1600,2900], 
		
	[1, "Ryzen 7 5700U"    , 1000,1000],
	[1, "MacBook Air 2017" ,  539, 367],  //  Core i5 5250U
	[1, "MacBook Pro M3"   , 1600,1333], 
	[1, "MacBook Pro M1"   , 1394,1856], 
	[1, "MacBook Air M1"   , 1273, 971], 
	[1, "HP ProBook 430, i5-1135G7" , 782, 858],
	[1, "Lenovo T480, Core i5 8350U", 753, 210],
	[1, "Lenovo Flex 3, Intel N200" , 651, 177],
		
	[2, "iPad Air 4th Gen" , 1386, 386],
		
	[3, "iPhone 15 Pro"    , 1700, 934],
	[3, "iPhone 13 Pro Max", 1476, 556],
	[3, "iPhone SE 2020"   , 1180, 303],
	[3, "Google Pixel 6a"  ,  830, 638],
	[3, "Sony Xperia 1 II" ,  410, 720],
	[3, "iPhone 11"        ,  827, 207],
	[3, "LG G4 (2015)"     ,  111,  87],
	[3, "Google Nexus 7 2013",   48,  36],
		
	[0, "Your Device"      ,    0,   0]
];



	var MIDDB = {
	
		grps: [
			"Piano",
			"Chr. Percussion",
			"Organ",
			"Guitar",
			
			"Bass",
			"Strings",
			"Ensemble",
			"Brass",
			
			"Reed",
			"Pipe",
			"Synth Lead",
			"Synth Pad",
			
			"Synth Effects",
			"Ethnic",
			"Percussive",
			"Sound Effects"
		], 
		list: [
			 // 0
			"Acoustic Grand Piano","Bright Acoustic Piano","Electric Grand Piano","Honky-tonk Piano","Electric Piano 1","Electric Piano 2","Harpsichord","Clavichord",
			"Celesta","Glockenspiel","Music Box","Vibraphone","Marimba","Xylophone","Tubular bells","Dulcimer",
			"Drawbar Organ","Percussive Organ","Rock Organ","Church Organ","Reed Organ","Accordion","Harmonica","Tango Accordion",
			"Acoustic Guitar (nylon)","Acoustic Guitar (steel)","Electric Guitar (jazz)","Electric Guitar (clean)","Electric Guitar (muted)","Overdriven Guitar","Distortion Guitar","Guitar harmonics",
			
			// 32
			"Acoustic Bass","Electric Bass (finger)","Electric Bass (pick)","Fretless Bass","Slap Bass 1","Slap bass 2","Synth Bass 1","Synth Bass 2",
			"Violin","Viola","Cello","Contrabass","Tremolo Strings","Pizzicato Strings","Orchestral Harp","Timpani",
			"String Ensemble 1","String Ensemble 2","SynthStrings 1","SynthStrings 2","Choir Aahs","Voice Oohs","Synth Voice","Orchestra Hit",
			"Trumpet","Trombone","Tuba","Muted Trombone","French Horn","Brass Section","SynthBrass 1","SynthBrass 2",
			
			// 64
			"Soprano Sax","Alto Sax","Tenor Sax","Baritone Sax","Oboe","English Horn","Bassoon","Clarinet",
			"Piccolo","Flute","Recorder","Pan Flute","Blown Bottle","Shakuhachi","Whistle","Ocarina",
			"Lead 1 (square)","Lead 2 (sawtooth)","Lead 3 (calliope)","Lead 4 (chiff)","Lead 5 (charang)","Lead 6 (voice)","Lead 7 (fifths)","Lead 8 (bass + lead)",
			"Pad 1 (new age)","Pad 2 (warm)","Pad 3 (polysynth)","Pad 4 (choir)","Pad 5 (bowed)","Pad 6 (metallic)","Pad 7 (halo)","Pad 8 (sweep)",
			
			// 96
			"FX 1 (rain)","FX 2 (soundtrack)","FX 3 (crystal)","FX 4 (atmosphere)","FX 5 (brightness)","FX 6 (goblins)","FX 7 (echoes)","FX 8 (sci-fi)",
			"Sitar","Banjo","Shamisen","Koto","Kalimba","Bag pipe","Fiddle","Shanai",
			"Tinkle Bell","Agogo","Steel Drums","Woodblock","Taiko Drum","Melodic Tom","Synth Drum","Reverse Cymbal",
			"Guitar Fret Noise","Breath Noise","Seashore","Bird Tweet","Telephone Ring","Helicopter","Applause","Gunshot"
		],
		drums: [
			"","","","","","","","","","","","","","","","","","","","","","","","","","","",
			// 27
			"High Q","Slap Noise","Scratch Push",
			// 30
			"Scratch Pull","Stick Click","Square Click","Metronome Click","Metronome Bell",
			// 35
			"Acoustic Bass Drum","Bass Drum 1","Side Stick","Acoustic Snare","Hand Clap",
			// 40
			"Electric Snare","Low Floor Tom","Closed Hi Hat","High Floor Tom","Pedal Hi-Hat",
			// 45
			"Low Tom","Open Hi-Hat","Low-Mid Tom","Hi-Mid Tom","Crash Cymbal 1",
			// 50
			"High Tom","Ride Cymbal 1","Chinese Cymbal","Ride Bell","Tambourine",
			// 55
			"Splash Cymbal","Cowbell","Crash Cymbal 2","Vibraslap","Ride Cymbal 2",
			// 60
			"Hi Bongo","Low Bongo","Mute Hi Conga","Open Hi Conga","Low Conga",
			// 65
			"High Timbale","Low Timbale","High Agogo","Low Agogo","Cabasa",
			// 70
			"Maracas","Short Whistle","Long Whistle","Short Guiro","Long Guiro",
			// 75
			"Claves","Hi Wood Block","Low Wood Block","Mute Cuica","Open Cuica",
			// 80
			"Mute Triangle","Open Triangle","Shaker","Jingle Bell","Belltree",
			// 85
			"Castanets","Mute Surdo","Open Surdo"
		]
	};
	
	MIDDB.list[200]="Percussions";
	MIDDB.list[300]="Text";
	MIDDB.list[500]="Tempo";
	MIDDB.list[501]="Time Signature";
	
	
	

var SNDS = [ 
	[
		"Coffin Dance",
		"tYzLDYAgAEOfuzhA00AIO8AOupE347YiEi9evHjoS5N+mFiAtWnnmK0Z/UY2W0adZCuZjBKKVkTBCoPcTB5pMPEa0grPQ7WKqai8vLv/0qyc"
	],
	[
		"Blinding Lights",
		"Y2BiSGBgYHgDxAuB2J7hfyAza9Y1hpnK9RLKDB5q9RJqDB542RIQkgiVA6iLQR3EYFCH6pUActUZGDawpzAcCGeY4Fsv4cvQqAGmKrzrJbwZJMBsCf96CX8GD496CQ8GD7B4BQlKg+olgmDiYDX4xSHsVg6wERJgIYaN7HIMB4MZJprWMzjWN1eYMjA4MjRxGNQz2AB5BgwMNkCecT2DPZBnDIq8Jg5klQA="
	],
	[
		"What Was I Made For",
		"tVE7TsNAEH1LihQ0KXOAFHYRvEhxVpYtZ42FYiUpoEXxzvgWtOYEcBPooeAEHAlm11GIkFIiuVjvezPvs1Bg4GIJ4APf96PL9y+8jh/xHDNSh8LBkqq7fhUDKVAAFqihqk1fFk7NOmiG6WA7VAI4ngEaMCdU2yVmJ+ck71REWLBHhV8zRVALID8ynVwmZjP86sGCX/WvLjgCzrtIUkJNKqawjXp7tFCVAvcr7VtSlkTZGzFEf8Qta7OVg174HSpi5OLU0Ynstdle3bJKg6mqU/ExqsSplrhFX1QYzUlljILFIs2B7EQh24Rs7pAt89l+g+XsUbNTOZJCwhyKVZbpGKcInGyrCiTS9rAkXKqoc8NLeRr5KrNmkNbCeRs/4POmty/rVq+BhrQ02ED7+tp+UoPXbgAauxdgGgCuyNc3kYDn5ygAra79nK6HuVbmuHRSzbSUz+lSnOz91qptfF97tq2gT3cWvS3bgLug6pqgytYd8B8="
	],
	[
		"Baby Shark",
		"7ZRNahtBEIW/xGSfZTMYJHAY9GNMuWxsQmA8SBgJ2eAcoZe5hhTISpDfjc+QS+Rvl20ukJukplstz2iC8cYOiCz09Or166qeorp5goedX8Bv+/2ER5/h8Qvjb7geqB9AC5fsKc/UAg5VDpE9gkIQg2lrFAvzKpS8Im10NZTYlny7OnA/ihgeaHNylAP+6ys9zl5crTvzZMhXk2lifQjjalOJGw3hy+A171TnpcKRuiPmvc3Ip2Da5BQqIaSAs0rkDHerzqyxxAwuVgYu7ua5stPNlCvsDy4tuoSmuI6mFnx9vuT9UKWvDJE+GB/CvqGyz0q3rvRDC3sqveD5t/5e8EdnHjPAt5dLPnRUOkgdM5Ws4q6DSyiJ00JXR6fO3aAkTgsbzl11uzcoidPChjNTl7F4FQpLQjuobx1IEtqBfKuwJLTCvlVAElpTfOBRd/dcd97L1GfVd3v7+u871+XHQr2NcKm+hLHKeBNdQlfndnvCLnmAXWvPSBkjI+ZPwx2srvlxuIB2+mM4VWLe08DHt3G3wa1MFf5NX78VqZZsR62gN/KcKBbGLp8YsUaHly4OCOElq8bE3rIf3bd8KqoMTNQVVUImSEtZdMsgTdWVQZoiLSWZJkmaJFNNWXQtuZ3tPCQfwTl/AA=="
	],
	[
		"Godfather",
		"lZExbsJQEEQfSpEyKGegQTQrLASSLYixBQ5U3OAXewDKtL5Bco1UuUJOkeMku/sNQeki2db/szOzu2NGJBi92/vIx/0L36e78cMXr6IsVSp7YKM0fmYDDSLgVVgpVl0rtTq4sjPU9OMQm6x/uuWauv6F1PnmXJMWwVg7IxXKAqzXmgu1wNkxR0BF0IdxNBWBVIE0+NX8VgOSxP2SOJjP3raKJeYqU2XuU9HaBrHEQsU5Kk6L7WtokamPMqgmocqpzOy5lAqVmFVsvBzVhDSLXasch1Htnvethh1S6bOKkUqyFzmEpXu5Xszl2iPwz+f+/GbdG+hUOjiqHJQj0ikHBqTLCBx0wFulsy/sTKvs6M+Nh/hvoyaMtp64WHxbM6o9SPG01DvsVfYusEIo/hQ6K1RhEj9WNjFT6zO5uSXe3CBtiK+4DVxG69IzNCN+AA=="
	],
	[
		"Firestarter",
		"7ZpNaxNRFIZfEVuEQKcgmEVIKJQu2kUmBQvdtGXapg2ERn/BnZ3/wH2JFtSKVUGQbrsQBXHrTuvGlWsX/gV/g97cfDiZzMRJLaaxz+ad99ycOTnPyXwk7WhKodS4KV3bkXLfpRtvJe+edGVOuv5VP+9cnfpS0Kv5slYb4by0YI12F1rGdxr1+YiGA6/uRjRvC1pDzQtd07iaxtU0WjRaMbZya99FuVB2JR/1rbRo2J8Ze7Vdv29laH482cT3Tau/AgUUUEABBRRQQAEFFFBAAQUUUEABBRRQQAEFFFBAAQUUUEABBRRQQAHFJFMspHOlvWP2yYyxwtCp5nrUK+p6E1/niSmemOKqBQUUUEABBRRQQAEFFFBAAQUUUEABBRRQ/CcU5QgFf/emJjX5HwrXSSiggAKKiaVodd6ub7qh8pfxiQ7XA9NgGkyDaTANpsE0Mn/HyNn8+R51y0fV4jdl3ar0fvquPhZ1tGb8Nalq/GpmDYwCyWpVvjXbxt/uvLq/QbmLUu4xwztzuR/MjnJZyvUuo/b6WzH7G/a6W7HvQURERERENIHRtAtmM/vOb6iKYj6es+TWl603WmolaFnD8pNqZsmnf/qnf/qn/7P1H7r1zm+bQx1tGX9LQlEU/ce6abQlf1PaNOev9H8B+j/kQOcEu7z9oyiKcv2n/8m8f73hREJRdGz6ae5Ez4pmt2BU1HRBs0XjF6rW5wtSyfmS89310HnyySef/InLf1BJC5gc+ZOef8yAyCeffPLb+c1s9/6xBHxe5F/C/LAond76ED7fMf6O/Ii+9AaWHmVaen3WHd9559dEwtK3waUng0v3B5f0+fapXuyZpvak9uags30Y2x4rU1pTwUwuUG4ELY2o5RF1fURtjKgGRXt6kBt6nvzh9Pl9GtVnvGBGdXmB+n3JC0odX3O+1vZlLygn+Pq6F6x39436hhc0unWc7+xrvMAk+Lrz9aE+bd9x1ulxNZJ9dA5ps6o5X+v5xDk7X0/0iZ9Xio9+vmnHQM352lDP8cPx8zfHD7fxsepJ8m3kaf9tpH/zCw=="
	]
];

