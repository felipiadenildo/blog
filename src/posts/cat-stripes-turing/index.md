---
title: "How a cat gets its stripes: Turing patterns and tabbies"
code: tabby
short: How a cat gets its stripes
dek: "A short review of reaction-diffusion, from Turing's 1952 paper to the genes of the tabby cat."
description: "Reaction-diffusion from Turing to the tabby cat: how two substances make spots and stripes, what cat genetics found, with simulations to run."
date: 2026-11-28T18:00:00Z
unlisted: true
model: review
topics: [biology, math]
doodles: true
learn:
  - what Turing guessed in 1952, and how spreading can make a pattern
  - the rule of activation near and inhibition far, and what it predicts for tails
  - how the idea was tested in fish, mice and lizards
  - which genes make a tabby, and what in a cat's coat is not a Turing pattern
prereqs:
  - text: a derivative as a rate of change
    url: https://www.khanacademy.org/math/calculus-1/cs1-derivatives-definition-and-basic-rules
---
<p class="has-doodle">{% doodle "color-palette" %}A tabby kitten is not born with a drawing on it. Before there is any fur, the skin of the embryo looks the same everywhere, and yet the stripes are decided there: where they run, how wide they are, how far apart. Something turns a uniform sheet of cells into a pattern.</p>

<div class="pair">
<figure id="tabby-fig-mackerel" style="--ar: 1.5">
<img src="/cat-stripes-turing/images/mackerel.webp" alt="A mackerel tabby walking on snow, looking back: narrow dark stripes on its sides and legs, and dark rings on its tail." width="1000" height="666" loading="lazy">
<figcaption>A mackerel tabby: narrow stripes, evenly spaced, and rings on the tail {% cite "img-mackerel" %}.</figcaption>
</figure>
<figure id="tabby-fig-wain-cigar" style="--ar: 0.675">
<img src="/cat-stripes-turing/images/wain-cigar.webp" alt="A painted tabby cat in a collar and monocle, smoking a cigarette and looking pleased with itself." width="390" height="578" loading="lazy">
<figcaption>A tabby who has never asked where his stripes came from. Louis Wain, 1879 {% cite "img-wain-cigar" %}.</figcaption>
</figure>
</div>

In 1902 Rudyard Kipling gave the leopard a story: a man pressed his fingertips all over its coat, and if you look closely at any leopard, the tale says, the spots still come in fives {% cite "kipling1902" %}. Like every Just So Story, it sounds right and cannot be checked. Fifty years later a mathematician proposed an answer that could be checked: a recipe that, with the right chemistry, paints a coat without anyone holding the brush. Testing it took about seventy years and led, among other places, to the genes of the tabby. {% ref "tabby-fig-timeline" %} maps the road, and the sections below follow it in order.

<figure id="tabby-fig-timeline">
{% sketch "tabby-fig-timeline" %}
<figcaption>From Turing's guess to the cat's genes. Each line links to its section.</figcaption>
</figure>

## A mathematician's guess <span class="when">1952</span>

<div class="beside">
<figure id="tabby-fig-turing" class="portrait">
<img src="/cat-stripes-turing/images/turing.webp" alt="Black and white portrait of Alan Turing in a suit and tie." width="600" height="800" loading="lazy">
<figcaption>Alan Turing in 1951 {% cite "img-turing" %}.</figcaption>
</figure>

Alan Turing is remembered for helping to break German codes in the Second World War and for the ideas behind the modern computer {% cite "turingwiki" %}. In 1952, two years before he died, he published a paper on a question from biology {% cite "turing1952" %}: how does an embryo that starts out nearly uniform end up with spots, stripes or fingers?

Think of a drop of ink in a glass of water. It spreads until the colour is the same everywhere. Spreading, which chemists call diffusion, wipes patterns out. Turing showed that it can also help make one. He imagined two substances, which he called {% term "t-morphogen", "morphogens" %}, that react with each other and spread through the tissue at different speeds. Under the right conditions a tiny random bump in one of them does not fade: it grows, and the tissue settles into a regular pattern of high and low concentration {% cite "turing1952" %}. {% ref "tabby-ani-ink" %} sets the two cases side by side.

{% termcard "t-morphogen", "morphogen", "https://doi.org/10.1098/rstb.1952.0012", "Turing (1952)" %}A substance whose concentration tells cells what to become. Turing's paper uses the word for the two reacting substances.{% endtermcard %}

</div>

<figure id="tabby-ani-ink">
<div data-fig="tabby-ani-ink">
{% sketch "tabby-ani-ink" %}
<div class="fig-foot js-only"><button type="button" class="restart" data-action="pause">pause</button></div>
</div>
<figcaption>Left, one substance that only spreads: a bump flattens out. Right, two substances that react and spread at different speeds: small random bumps grow into a regular row. An illustration, not a simulation.</figcaption>
</figure>

In an animal, this would mean that two substances in the skin of the embryo lay down the marks before any hair or scale grows. Turing could not say which substances they might be, and in 1952 nobody could look for them.

What he could do was write the idea down. Each substance gets two terms: how fast it is made or destroyed where it is, the <span class="t-word t-react">reaction</span>, and how fast it spreads to its neighbours, the <span class="t-word t-diff">diffusion</span>. For a substance <i>u</i> that reacts with a second one, <i>v</i>:

<figure id="tabby-fig-rd">
{% math %}
\frac{\partial u}{\partial t} = \class{t-diff}{D\,\nabla^2 u} + \class{t-react}{f(u, v)}
{% endmath %}
<ul class="math-terms">
<li>{% m "\\frac{\\partial u}{\\partial t}" %}<span>how fast <i>u</i> changes at one point</span></li>
<li class="t-diff">{% m "D\\,\\nabla^2 u" %}<span>spreading to the neighbours; <i>D</i> sets how fast</span></li>
<li class="t-react">{% m "f(u, v)" %}<span>reacting where it is</span></li>
</ul>
<figcaption>The reaction-diffusion equation for one substance, with what each term means.</figcaption>
</figure>

The spreading term uses the {% term "t-laplacian", "Laplacian" %}, ∇²<i>u</i>. In a dip it is positive and fills the dip; on a peak it is negative and flattens the peak. Left alone, it would only smooth the skin out, which is why the reaction term has to push back.

{% termcard "t-laplacian", "Laplacian", "https://www.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/laplacian/v/laplacian-intuition", "Khan Academy" %}The difference between the average of a point's neighbours and the point itself. Diffusion moves each point toward that average.{% endtermcard %}

The equations allowed patterns, but they did not say what kind of chemistry would make one, and whether any of this happened in real embryos was debated for decades {% cite "kondo2010" %}. The first step toward a test was a rule simple enough to look for.

## Activate near, inhibit far <span class="when">1972</span>

Twenty years later Alfred Gierer and Hans Meinhardt turned Turing's mathematics into such a rule. A pattern appears when one substance, the activator, boosts its own production and that of a second substance, the inhibitor, which suppresses the activator and spreads farther {% cite "gierer1972" %}.

<dl>
<dt class="has-doodle">{% doodle "creativity-idea-bulb" %}Activator</dt>
<dd>Makes more of itself and of the inhibitor. It spreads slowly, so it stays near where it started.</dd>
<dt>Inhibitor</dt>
<dd>Stops the activator. It spreads fast, so it reaches far.</dd>
</dl>

Picture a few fires in a dry forest, and firefighters who drive faster than the fire spreads. Each fire grows where it started, but the firefighters it calls arrive ahead of it and stop new fires nearby. The forest ends up with burned patches and gaps between them, at a distance set by how far the firefighters drive. {% ref "tabby-ani-activate" %} draws the same story for one line of tissue.

<figure id="tabby-ani-activate">
<div data-fig="tabby-ani-activate">
{% sketch "tabby-ani-activate" %}
<ol class="anim-steps"><li>A small bump of activator starts.</li><li>It grows, and the inhibitor it makes spreads wider.</li><li>New bumps grow one reach away, where the inhibitor fades.</li></ol>
<div class="fig-foot js-only"><button type="button" class="restart" data-action="pause">pause</button></div>
</div>
<figcaption>Activate near, inhibit far on one line of tissue: the activator (solid) and the inhibitor it makes (dashed), which spreads wider. An illustration, not a simulation.</figcaption>
</figure>

In this picture a stripe is a burned patch, and the distance from one stripe to the next tells you how far the inhibitor reaches. A rule like this is easy to state and hard to imagine on a whole body, and the quickest way to see what it does is to run it.

## Trying it on a computer <span class="when">1984 to 1993</span>

In 1984 D. A. Young cut the rule down to a grid of pigment cells, each either on or off. An "on" cell helps the cells close to it and holds back the cells in a ring farther out; the model has no explicit diffusion, only the two distances {% cite "young1984" %}. Changing how strong the hold-back is moves the pattern from mostly dark, through stripes, to spots {% cite "young1984" %}. Each square of the grid is a pigment cell, and {% ref "tabby-lab-young" %} draws one cell's disc and ring over the skin at the same scale.

<figure id="tabby-lab-young">
<div class="taped lab" data-fig="tabby-lab-young">
<p class="question">What do the inhibitor's reach and strength do?</p>
<ol class="fig-steps js-only">
<li><label class="slider">reach<input type="range" data-p="reach" min="3" max="10" step="0.5" value="6"><output data-val="reach">6 cells</output></label></li>
<li><label class="slider">strength<input type="range" data-p="strength" min="0.6" max="2" step="0.05" value="1"><output data-val="strength">1.00</output></label></li>
</ol>
<div class="stage young">
<div class="pane"><div class="layers"><canvas class="patch" width="96" height="96" aria-label="A patch of skin: dark cells are on, light cells are off"></canvas><canvas class="rule" width="576" height="576" aria-hidden="true"></canvas></div></div>
</div>
<ul class="legend"><li>white square: one cell</li><li>blue disc: the cells it helps</li><li>red ring: the cells it holds back</li><li>point at the skin to move it</li></ul>
</div>
<figcaption>Young's model on a patch of 96 by 96 cells whose edges wrap around, twelve rounds from the same random start each time.</figcaption>
</figure>

{% mnote %}Strength here is the ring's total hold-back against the disc's total help, so moving the reach changes the spacing and leaves the shape alone.{% endmnote %}

Young's rule draws marks. A chemical model shows how many kinds of mark two substances can draw. In the Gray-Scott model, which John Pearson explored on a computer in 1993, <i>u</i> is fed into the dish at a rate <span class="t-word t-feed"><i>F</i></span>; <i>v</i> turns <i>u</i> into more <i>v</i>, and is removed at a rate <i>F</i> + <span class="t-word t-kill"><i>k</i></span> {% cite "pearson1993" %}. Two numbers, <i>F</i> and <i>k</i>, decide almost everything: Pearson mapped them and found spots that divide, stripes, mazes, waves and spirals {% cite "pearson1993" %}. In {% ref "tabby-lab-dish" %} you move <i>F</i> and <i>k</i> on his map.

<figure id="tabby-lab-dish">
<div class="taped lab" data-fig="tabby-lab-dish">
<p class="question">What do F and k do?</p>
<ol class="fig-steps js-only">
<li><span>On the map, click a named point to start that pattern, or drag the marker (arrow keys work too).</span></li>
<li><span>Draw on the dish to add <i>v</i>.</span></li>
</ol>
{% math %}
\begin{aligned}
\frac{\partial u}{\partial t} &= \class{t-diff}{D_u \nabla^2 u} - \class{t-react}{u v^2} + \class{t-feed}{F\,(1 - u)} \\
\frac{\partial v}{\partial t} &= \class{t-diff}{D_v \nabla^2 v} + \class{t-react}{u v^2} - \class{t-kill}{(F + k)\,v}
\end{aligned}
{% endmath %}
<ul class="math-terms">
<li class="t-diff">{% m "D_u \\nabla^2 u,\\ D_v \\nabla^2 v" %}<span>both spread, <i>v</i> at half the speed of <i>u</i></span></li>
<li class="t-react">{% m "u v^2" %}<span><i>v</i> turns <i>u</i> into <i>v</i></span></li>
<li class="t-feed">{% m "F\\,(1 - u)" %}<span><i>u</i> is fed in at rate <i>F</i></span></li>
<li class="t-kill">{% m "(F + k)\\,v" %}<span><i>v</i> is removed at rate <i>F</i> + <i>k</i></span></li>
</ul>
<div class="stage dish">
<div><canvas class="sim js-only" width="160" height="160" aria-label="Simulated dish: dark where v is high. Draw on it to add v."></canvas>
<noscript><img src="/cat-stripes-turing/images/stripes.png" alt="A still of the simulation: dark stripes and loops on a light ground." width="400" height="400"></noscript>
<p class="legend">the dish · dark = more <i>v</i></p></div>
<div class="js-only"><canvas class="pad" width="256" height="256" tabindex="0" aria-label="Map of F and k: up raises F, right raises k"></canvas>
<p class="pad-axes"><span>↑ <span class="t-word t-feed"><i>F</i></span> <span data-val="f">0.0300</span></span><span><span class="t-word t-kill"><i>k</i></span> <span data-val="k">0.0620</span> →</span></p></div>
</div>
<div class="fig-foot js-only"><output aria-live="polite">This is "spots". Click another named point on the map, or drag the marker.</output><button type="button" class="restart" data-action="pause">pause</button></div>
</div>
<figcaption>Gray-Scott in the browser, 160 by 160 cells, with Karl Sims' settings. The named points on the map are from Pearson's map.</figcaption>
</figure>

{% mnote %}Strictly, many Gray-Scott patterns are not Turing patterns: Pearson notes that, with the spreading speeds he used, the model has no stable ones, though the ingredients are the same.{% endmnote %}

<figure id="tabby-fig-wain-play" class="cartoon wide">
<img src="/cat-stripes-turing/images/wain-at-the-play.webp" alt="A theatre box full of cats in bows and frills, all staring wide-eyed at the stage." width="900" height="563" loading="lazy">
<figcaption>The audience after ten minutes in front of the dish. Louis Wain, "At the Play. An exciting moment", 1906 {% cite "img-wain-play" %}.</figcaption>
</figure>

A screen full of stripes shows that the rule can draw them. It does not show that animals use it. For that, the model has to predict something about real animals that could turn out to be wrong.

## Predictions on animals <span class="when">1981 to 1988</span>

James Murray made such predictions. In 1981 he proposed that one reaction-diffusion system could lay down the coat markings of many mammals {% cite "murray1981" %}, and in 1988 he explained the idea to a general audience, in an article whose title echoes Kipling's: "How the leopard gets its spots" {% cite "murray1988" %}. In his model the same chemistry gives different patterns on bodies of different size and shape.

The first prediction is about size. On a very small body the pattern has no room to form. Small animals such as the mouse are uniform, mid-sized ones such as the leopard are patterned, and very large ones such as the elephant are uniform again {% cite "murray1988" %} ({% ref "tabby-fig-size" %}).

<figure id="tabby-fig-size">
{% sketch "tabby-fig-size" %}
<figcaption>Murray's size rule: the same chemistry leaves a small body plain, covers a middle-sized one in marks and leaves a very large one even again. A sketch after Murray (1988).</figcaption>
</figure>

The second is about shape, and it is the one you can check on a cat. When a spotted surface gets thin enough, the spots turn into stripes running around it. So a spotted animal can have a striped tail, but a striped animal cannot have a spotted tail {% cite "murray1988" %}. The leopard's spots reach almost to the tip of its tail, the cheetah has rings at the end of its tail, and the genet's tail is ringed all along {% cite "murray1988" %} ({% ref "tabby-fig-tails" %}).

<figure id="tabby-fig-tails">
<div class="gallery">
<div><img src="/cat-stripes-turing/images/leopard.webp" alt="A leopard walking on a rock, its tail curled up, spotted almost to the tip." width="960" height="640" loading="lazy"><p class="photo-cap">Leopard {% cite "img-leopard" %}.</p></div>
<div><img src="/cat-stripes-turing/images/cheetah.webp" alt="A cheetah stretching on dry ground; its spotted tail ends in dark rings." width="960" height="640" loading="lazy"><p class="photo-cap">Cheetah {% cite "img-cheetah" %}.</p></div>
<div><img src="/cat-stripes-turing/images/genet.webp" alt="A spotted genet on a branch, its long tail hanging down in black and white rings." width="960" height="1280" loading="lazy"><p class="photo-cap">Common genet {% cite "img-genet" %}.</p></div>
</div>
<figcaption>Murray's tail rule on three animals: spots almost to the tip on the leopard, rings at the end on the cheetah, rings all along on the genet.</figcaption>
</figure>

The tabby in {% ref "tabby-fig-mackerel" %} follows the rule too: stripes on the body and rings toward the end of the tail. {% ref "tabby-fig-tail" %} runs Young's rule from {% ref "tabby-lab-young" %} on a tail that narrows, and the rings appear where the tail gets thin.

<figure id="tabby-fig-tail">
<div class="taped"><img src="/cat-stripes-turing/images/tail-young.png" alt="A tail drawn from the side, wide at the base on the left and narrowing to a tip on the right: round dark spots on the wide part, then bands across the tail toward the tip." width="908" height="130" loading="lazy"></div>
<figcaption>Young's rule from {% ref "tabby-lab-young" %} on a tail that narrows, base on the left: spots where the tail is wide, rings once it is only a few spots around. The tail is computed as a tube whose cells wrap around, and seen from one side.</figcaption>
</figure>

These predictions fit, but fitting is not proof: another mechanism might draw the same tails. What was still missing was a pattern caught while it formed.

## Caught in living things <span class="when">1995 to 2017</span>

In 1995 Shigeru Kondo and Asai began their paper by saying that biology still had "no conclusive experimental evidence" for a reaction-diffusion system {% cite "kondo1995" %}. They found a way to look for one in an animal whose pattern keeps moving.

A mammal's coat pattern is laid down early and then simply grows with the animal, the way a drawing on a balloon grows as you blow it up {% cite "kondo1995" %}. The stripes of the angelfish <i>Pomacanthus</i> do not. As the fish grows, they rearrange, and the gaps between them stay the same {% cite "kondo1995" %}. A fixed drawing cannot do that; a pattern that is being drawn all the time can ({% ref "tabby-fig-fish" %}).

<figure id="tabby-fig-fish">
{% sketch "tabby-fig-fish" %}
<figcaption>What growth does to a pattern. A mammal's marks enlarge with the body; an angelfish keeps the spacing between its stripes by adding and rearranging them. A sketch after Kondo and Asai (1995).</figcaption>
</figure>

Kondo and Asai ran a Turing model on a growing fish and compared it with real ones. The simulation predicted how the stripes would rearrange next, and the fish did the same, which, they wrote, strongly suggests a reaction-diffusion wave behind the pattern {% cite "kondo1995" %}. The emperor angelfish, one of the species in the genus, changes so much as it grows that an 1873 plate gives the young and the adult two different names ({% ref "tabby-fig-angelfish" %}).

<figure id="tabby-fig-angelfish" class="cartoon">
<img src="/cat-stripes-turing/images/angelfish-1873.webp" alt="A colour plate of two angelfish: above, a small dark fish with white curved rings; below, a large yellow fish with many thin blue stripes." width="960" height="1084" loading="lazy">
<figcaption>The young (above) and the adult (below) emperor angelfish look so different that this plate from 1873 gives them two names, <i>Holacanthus nicobariensis</i> and <i>H. imperator</i>. Both are <i>Pomacanthus imperator</i> {% cite "img-angelfish" %}.</figcaption>
</figure>

Over the next two decades the same kind of test was run on other animals. Each one starts from something the model predicts and checks it in the living tissue ({% ref "tabby-tab-tests" %}).

<figure id="tabby-tab-tests" data-kind="table">
<div class="table-wrap"><table>
<thead><tr><th>Animal</th><th>What the model said</th><th>What was done</th><th>What was seen</th></tr></thead>
<tbody>
<tr><td>Angelfish, 1995</td><td>stripes keep their spacing as the body grows</td><td>growing fish compared with a simulation</td><td>the simulation predicted the next rearrangements {% cite "kondo1995" %}</td></tr>
<tr><td>Mouse hair, 2006</td><td>more inhibitor, fewer follicles</td><td>mice made extra DKK, an inhibitor of WNT</td><td>follicles more widely spaced, as the WNT and DKK model predicted {% cite "sick2006" %}</td></tr>
<tr><td>Zebrafish, 2009</td><td>near and far effects of opposite sign</td><td>pigment cells killed by laser in one small area</td><td>the stripes grew back; black and yellow cells push each other away up close, but black cells need yellow ones farther off {% cite "nakamasu2009" %}</td></tr>
<tr><td>Mouse fingers, 2014</td><td>a network of three signals spaces the digits</td><td>experiments combined with a computer model</td><td>the model reproduced the activity of the gene <i>Sox9</i> in normal and in altered limbs {% cite "raspopovic2014" %}</td></tr>
<tr><td>Lizard scales, 2017</td><td>reaction-diffusion on scaly skin acts like an on-off grid</td><td>scale colours followed for four years</td><td>each scale switches between green and black by a rule on its neighbours {% cite "manukyan2017" %}</td></tr>
</tbody>
</table></div>
<figcaption>Tests of the reaction-diffusion idea in living animals. The cat comes in the next section.</figcaption>
</figure>

Two of these rows changed what "substance" means. In zebrafish there was no pair of molecules to find: the activator and the inhibitor are the pigment cells themselves, which help or block each other depending on distance, and that network has the properties a Turing pattern needs {% cite "nakamasu2009" %}. In the ocellated lizard the working unit is a whole scale. Each one is green or black and changes colour according to its neighbours, the same kind of on-off grid that Young had drawn in 1984, and the authors showed how such a grid comes out of a reaction-diffusion system when skin thickness varies from scale to scale {% cite "manukyan2017" %}. {% ref "tabby-fig-living" %} shows the lizard young and grown, beside the zebrafish.

<figure id="tabby-fig-living">
<div class="gallery" style="grid-template-columns: repeat(2, 1fr)">
<div><img src="/cat-stripes-turing/images/lizard-young.webp" alt="A young ocellated lizard on gravel, brown with rows of pale spots." width="960" height="638" loading="lazy"><p class="photo-cap">Young ocellated lizard {% cite "img-lizard-young" %}.</p></div>
<div><img src="/cat-stripes-turing/images/lizard-adult.webp" alt="An adult ocellated lizard on white, green with a maze of black scales." width="960" height="640" loading="lazy"><p class="photo-cap">Adult ocellated lizard {% cite "img-lizard-adult" %}.</p></div>
<div><img src="/cat-stripes-turing/images/zebrafish.webp" alt="A zebrafish from the side, with dark blue and pale gold stripes along its body." width="960" height="375" loading="lazy"><p class="photo-cap">Zebrafish {% cite "img-zebrafish" %}.</p></div>
<div><img src="/cat-stripes-turing/images/shell.webp" alt="A textile cone shell covered in white triangles on a brown net." width="800" height="600" loading="lazy"><p class="photo-cap">Textile cone shell {% cite "img-shell" %}.</p></div>
</div>
<figcaption>More patterns studied as reaction-diffusion: the lizard as a young animal and as an adult, the zebrafish, and a cone shell, the subject of a whole book of models by Meinhardt {% cite "meinhardt1995" %}.</figcaption>
</figure>

By 2010 Kondo and Takashi Miura could write that a number of compelling examples had "gradually alleviated much of the skepticism" {% cite "kondo2010" %}. Each example had found its own activator and inhibitor: molecules in a mouse's skin, cells in a fish, scales in a lizard. For the cat, that left a concrete question: which molecules?

## The cat's genes <span class="when">2012 to 2025</span>

A cat is a hard animal to catch in the act, because its stripes are decided in the fetus. Kaelin, Barsh and their colleagues came at it from two sides: cats whose patterns differ, and the skin of cat fetuses.

In 2012 they found the gene behind the difference between a mackerel tabby, with narrow stripes, and a blotched tabby, with wide swirls: <i>Taqpep</i> {% cite "kaelin2012" %}. Looking across 31 other species of cat, they found that the same gene causes the king cheetah, a rare cheetah whose spots run together into blotches and stripes {% cite "kaelin2012" %} ({% ref "tabby-fig-king" %}). A second gene, <i>Edn3</i>, is made where the dark marks will be. They proposed two stages: <i>Taqpep</i> helps set a periodic pre-pattern while the skin develops, and <i>Edn3</i> later turns it into dark hair {% cite "kaelin2012" %}.

<figure id="tabby-fig-king" class="cartoon wide">
<img src="/cat-stripes-turing/images/king-cheetah.webp" alt="A king cheetah walking on red earth: instead of round spots, its coat has thick black blotches and three stripes down the back." width="960" height="618" loading="lazy">
<figcaption>A king cheetah: the same species as the cheetah in {% ref "tabby-fig-tails" %}, with a change in <i>Taqpep</i> {% cite "img-king" %}.</figcaption>
</figure>

In 2021 they looked at the pre-pattern itself. In the skin of cat fetuses, before any hair, they saw stripe-like changes in the thickness of the skin, and before those, a pattern of gene activity {% cite "kaelin2021" %}. At its centre is <i>Dkk4</i>, which makes an inhibitor of WNT signalling; cats with a broken copy have ticked coats, with no stripes on the body {% cite "kaelin2021" %}. They found molecules there that act together as activators and inhibitors, as Turing's theory expects, and suggest that a similar mechanism spaces hair follicles, the system tested in mice in 2006 {% cite "kaelin2021, sick2006" %}. In their words, the results bring "molecular understanding to how the leopard got its spots" {% cite "kaelin2021" %}.

<figure id="tabby-tab-genes" data-kind="table">
<div class="table-wrap"><table>
<thead><tr><th>Gene</th><th>What it does</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Taqpep</td><td>A broken copy turns mackerel stripes into the wide swirls of the blotched tabby. In cheetahs, it merges spots into the blotches of the king cheetah.</td><td>{% cite "kaelin2012" %}</td></tr>
<tr><td>Edn3</td><td>Made where the dark marks will be; it turns the pre-pattern into dark hair.</td><td>{% cite "kaelin2012" %}</td></tr>
<tr><td>Dkk4</td><td>An inhibitor of WNT signalling. When it is broken, the coat is ticked, as in the Abyssinian: no stripes, banded hairs all over.</td><td>{% cite "kaelin2021" %}</td></tr>
</tbody>
</table></div>
<figcaption>Three genes behind the tabby pattern.</figcaption>
</figure>

<figure id="tabby-fig-coats">
<div class="gallery">
<div><img src="/cat-stripes-turing/images/blotched.webp" alt="Close-up of a blotched tabby's side: a dark round blotch circled by a wide dark ring, like a target." width="1000" height="691" loading="lazy"><p class="photo-cap">Blotched: the "bullseye" on the side {% cite "img-blotched" %}.</p></div>
<div><img src="/cat-stripes-turing/images/ticked.webp" alt="Two Abyssinian kittens in a green blanket, their coats an even ticked brown with no stripes on the body." width="1000" height="627" loading="lazy"><p class="photo-cap">Ticked: Abyssinian kittens {% cite "img-ticked" %}.</p></div>
</div>
<figcaption>Taqpep changed in the first cat, Dkk4 in the second. Compare both with the mackerel in {% ref "tabby-fig-mackerel" %}.</figcaption>
</figure>

## So how does a cat get its stripes?

Early in the fetus, before there is any fur, signals in the skin, among them WNT and its inhibitor Dkk4, settle into a periodic pre-pattern, the way an activator and an inhibitor do in Turing's and Gierer and Meinhardt's models {% cite "kaelin2021" %}. <i>Taqpep</i> shapes that pre-pattern; change it and narrow stripes become blotches {% cite "kaelin2012" %}. Later the hair follicles in the marked regions switch on <i>Edn3</i> and grow dark hair {% cite "kaelin2012" %}. Then the kitten grows, and its stripes grow with it, enlarged rather than redrawn, unlike the angelfish's {% cite "kondo1995" %}. {% ref "tabby-ani-stages" %} draws the two stages.

<figure id="tabby-ani-stages">
<div class="taped" data-fig="tabby-ani-stages">
<div class="pane stage-cycle"><div class="layers"><canvas width="240" height="160" aria-label="Fetal skin with darker bands where the pre-pattern is high"></canvas><canvas width="240" height="160" aria-label="A grid of follicles; the ones on the dark bands are filled"></canvas><canvas width="240" height="160" aria-label="Short hair strokes, dark on the bands and light elsewhere"></canvas></div></div>
<ol class="anim-steps"><li>Fetal skin, before any hair: signals leave a periodic pre-pattern.</li><li>The follicles on the marked regions switch on Edn3.</li><li>Those follicles grow dark hair, the others light.</li></ol>
<div class="fig-foot js-only"><button type="button" class="restart" data-action="pause">pause</button></div>
</div>
<figcaption>The two stages of a tabby coat, after Kaelin and colleagues: in the fetal skin, signals such as WNT and its inhibitor Dkk4 leave a periodic pre-pattern; later the follicles in the marked regions switch on Edn3 and make dark hair. The pre-pattern is drawn from the dish's model with stripes stretched one way.</figcaption>
</figure>

That covers the tabby pattern. The rest of a cat's coat comes from mechanisms that have nothing to do with Turing.

## Not Turing: the rest of the coat

Three other features of a cat's coat come from mechanisms unrelated to Turing's:

<dl>
<dt>Orange</dt>
<dd>One gene on the X chromosome, ARHGAP36, switches the hair to the orange pigment. Two groups, in Japan and in the United States, found it independently in 2025 {% cite "toh2025, kaelin2025" %}. An orange cat still has a tabby pattern, just in orange.</dd>
<dt>Calico patches</dt>
<dd>In each early cell of a female embryo, one of the two X chromosomes is switched off at random, and every patch descends from one cell {% cite "lyon1961" %}.</dd>
<dt>White spots</dt>
<dd>They come from the KIT gene, which pigment cells need in order to spread over the body {% cite "david2014" %}. Where the cells do not arrive, the hair stays white.</dd>
</dl>

<figure id="tabby-fig-rest">
<div class="gallery">
<div><img src="/cat-stripes-turing/images/orange-and-tabby.webp" alt="An orange tabby and a brown tabby walking side by side on a paved path." width="1000" height="613" loading="lazy"><p class="photo-cap">Orange and brown, both tabby {% cite "img-orange" %}.</p></div>
<div><img src="/cat-stripes-turing/images/calico.webp" alt="A calico cat in tall grass, with patches of black, orange and white." width="722" height="1000" loading="lazy"><p class="photo-cap">Calico {% cite "img-calico" %}.</p></div>
</div>
<figcaption>Orange comes from one gene; calico patches from X inactivation, the white from KIT.</figcaption>
</figure>

{% mnote %}The orange and black patches need two X chromosomes, one with orange and one without. That is why calico cats are almost always female.{% endmnote %}

## Bonus: paint your cat

Each of the three settings below matches one mechanism from this post. The stripes come from the dish's model, so they are an illustration: a real cat uses Wnt, Dkk4 and Taqpep, not <i>u</i> and <i>v</i>.

<figure id="tabby-lab-cat">
<div class="taped lab" data-fig="tabby-lab-cat">
<p class="question">What does your cat look like?</p>
<div class="composer">
<canvas class="sim cat" width="480" height="480" aria-label="Your cat"></canvas>
<div>
<div class="layer"><b>Colour</b><div><div class="ctrl-options" role="group" aria-label="Colour"><button type="button" data-color="black" aria-pressed="true"><span class="swatch" style="background:#1f1b18"></span>black</button><button type="button" data-color="grey" aria-pressed="false"><span class="swatch" style="background:#545c66"></span>grey</button><button type="button" data-color="orange" aria-pressed="false"><span class="swatch" style="background:#b4561e"></span>orange</button><button type="button" data-color="tortie" aria-pressed="false"><span class="swatch" style="background:linear-gradient(90deg,#1f1b18 50%,#b4561e 50%)"></span>tortoiseshell</button></div><p>black or orange pigment; grey is a diluted black; tortoiseshell is the X mosaic, not Turing</p></div></div>
<div class="layer"><b>Tabby</b><div><div class="ctrl-options" role="group" aria-label="Tabby pattern"><button type="button" data-pattern="mackerel" aria-pressed="true">mackerel</button><button type="button" data-pattern="blotched" aria-pressed="false">blotched</button><button type="button" data-pattern="spotted" aria-pressed="false">spotted</button><button type="button" data-pattern="ticked" aria-pressed="false">ticked</button></div><p>reaction-diffusion; Taqpep and Dkk4 change it</p></div></div>
<div class="layer"><b>White</b><div><label class="slider">white<input type="range" data-p="white" min="0" max="1" step="0.05" value="0"><output>0%</output></label><p>KIT; not Turing</p></div></div>
</div>
</div>
<div class="fig-foot js-only"><output aria-live="polite">Your cat: black, mackerel tabby.</output><button type="button" class="restart" data-action="random">surprise me</button><button type="button" class="restart" data-action="save">save as image</button></div>
</div>
<figcaption>The cat composer. A link to the page keeps your settings.</figcaption>
</figure>

## What is still open

The models in this post are caricatures. Real skin has many interacting molecules, cells that move, and a body that grows and curves while the pattern forms; <i>u</i> and <i>v</i> stand for none of them in particular. Simple two-substance models are hard to match to real molecules, which is part of why the idea took decades to be accepted {% cite "kondo2010" %}.

The picture has also grown more complicated since. A review in 2020 by Landge, Müller and colleagues explains that real tissues use networks of several molecules, and that models of such networks have overturned rules drawn from the two-substance case: some make patterns even when the inhibitor spreads no faster than the activator {% cite "landge2020" %}. They also list what still shapes the result and is hard to model, such as noise, delays in the cell's response and the geometry of the tissue {% cite "landge2020" %}. For the cat, the main pieces now have names.

<figure id="tabby-fig-wain-phrenology" class="cartoon">
<img src="/cat-stripes-turing/images/wain-phrenology.webp" alt="A pen drawing of a cat in a smock feeling the bumps on the head of a worried cat, under signs advertising consulting hours." width="560" height="855" loading="lazy">
<figcaption>Seeing a pattern is easy; a model of it still has to be tested on the animal. Louis Wain, "Phrenology", 1911 {% cite "img-wain-phrenology" %}.</figcaption>
</figure>

## A curiosity: Louis Wain's cats

Every cartoon in this post is by Louis Wain (1860-1939), an English illustrator best known for cats that behave like people. He illustrated more than a hundred children's books, and over 1,100 of his pictures were printed as postcards {% cite "wain" %}. In 1924 his sisters had him certified insane, and he spent the rest of his life in mental hospitals, at Springfield, then Bethlem, then Napsbury from 1930 {% cite "wain" %}.

He kept painting cats there, and some of them dissolve into symmetric, brightly coloured patterns. In 1939 the psychiatrist Walter Maclay found a few of these paintings in a shop, put them in order and read the sequence as Wain's decline through schizophrenia. The paintings were not dated, though, and at Napsbury Wain was still painting cats in his old style alongside the abstract ones {% cite "wain" %}.

<figure id="tabby-fig-wain">
<div class="gallery">
<div><img src="/cat-stripes-turing/images/wain-happy.webp" alt="A drawing of a grinning white cat's face, with the words I am happy because every one loves me." width="700" height="740" loading="lazy"><p class="photo-cap">"I Am Happy Because Everybody Loves Me", about 1928 {% cite "img-wain-happy" %}.</p></div>
<div><img src="/cat-stripes-turing/images/wain-six-cats.webp" alt="Six cat paintings in a grid, from a realistic cat face to cats made of ever more intricate, colourful, symmetric patterns." width="500" height="426" loading="lazy"><p class="photo-cap">Six cats by Wain, arranged from realistic to abstract {% cite "img-wain-six" %}.</p></div>
</div>
<figcaption>Two late Louis Wains: a grinning cat, and cats turning into patterns. The order of the six is someone's arrangement, not a dated sequence.</figcaption>
</figure>

## Try it

1. In {% ref "tabby-lab-young" %}, slowly raise the strength and watch the stripes break into spots.
2. In {% ref "tabby-lab-dish" %}, click "spots" on the map, then drag the marker slowly upward (more <i>F</i>) and watch the spots change shape.
3. On "stripes", draw a line across the pattern. The stripes grow back around it at the same spacing, because <i>F</i> and <i>k</i> set the spacing, not where you drew.
4. In {% ref "tabby-lab-cat" %}, make a mackerel tabby, then switch to blotched. That is the change a broken <i>Taqpep</i> makes {% cite "kaelin2012" %}.

## Go deeper

**Inspirations**

- [Karl Sims, Reaction-Diffusion Tutorial](https://www.karlsims.com/rd.html): the clearest explanation of Gray-Scott in code; the dish uses his settings.
- [Robert Munafo, xmorphia](http://mrob.com/pub/comp/xmorphia/): the whole map of <i>F</i> and <i>k</i>, one pattern per point; the map in {% ref "tabby-lab-dish" %} is a small version of the idea.
- [Jason Webb, Reaction-Diffusion Playground](https://jasonwebb.github.io/reaction-diffusion-playground/): many presets and drawing tools.
- [Bret Victor, Explorable Explanations](https://worrydream.com/ExplorableExplanations/): the idea of a text whose numbers you can change.
- [Piotr Migdał, Equations explained colorfully](https://github.com/stared/equations-explained-colorfully): the coloured terms you can point at.
- [Nicky Case](https://ncase.me) and [Bartosz Ciechanowski](https://ciechanow.ski): explanations you learn by touching.

**Background**

- [Murray's 1988 article](https://doi.org/10.1038/scientificamerican0388-80): short and full of animals; the easiest way into the tail argument.
- [Kondo and Miura's review](https://doi.org/10.1126/science.1179047): the evidence up to 2010, for readers who want the biology.
- [Landge and colleagues' review](https://doi.org/10.1016/j.ydbio.2019.10.031): what changed when models moved from two molecules to real networks; open access.
- [Hohman and colleagues, Communicating with interactive articles](https://distill.pub/2020/communicating-with-interactive-articles/): why predicting before seeing helps you remember.

## References

{% bibliography %}

