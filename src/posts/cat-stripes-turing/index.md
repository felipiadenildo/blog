---
title: "How a cat gets its stripes: Turing patterns and tabbies"
short: How a cat gets its stripes
dek: "A short review of reaction-diffusion, from Turing's 1952 paper to the genes of the tabby, with simulations to play with and a cat to paint."
description: "Reaction-diffusion from Turing to the tabby cat: how two substances make spots and stripes, what cat genetics found, with simulations to run."
date: 2026-11-28T18:00:00Z
model: deep-dive
topics: [biology, math]
doodles: true
learn:
  - what Turing proposed in 1952, and how diffusion can make a pattern
  - activation near, inhibition far
  - how one simple model makes spots, stripes and mazes
  - what genetics found in cat coats, and what is not a Turing pattern
prereqs:
  - text: a derivative as a rate of change
    url: https://www.khanacademy.org/math/calculus-1/cs1-derivatives-definition-and-basic-rules
references:
  - key: turing1952
    text: "Turing, A. M. (1952). The chemical basis of morphogenesis. <i>Phil. Trans. R. Soc. Lond. B</i> 237, 37–72."
    doi: 10.1098/rstb.1952.0012
    note: "The founding paper: two substances that react and spread can turn a uniform tissue into a pattern."
  - key: gierer1972
    text: "Gierer, A., Meinhardt, H. (1972). A theory of biological pattern formation. <i>Kybernetik</i> 12, 30–39."
    doi: 10.1007/BF00289234
    note: "Local activation and long-range inhibition, the rule most biologists use."
  - key: pearson1993
    text: "Pearson, J. E. (1993). Complex patterns in a simple system. <i>Science</i> 261, 189–192."
    doi: 10.1126/science.261.5118.189
    note: "The map of Gray-Scott patterns by F and k, the source of the presets."
  - key: kondo1995
    text: "Kondo, S., Asai, R. (1995). A reaction–diffusion wave on the skin of the marine angelfish <i>Pomacanthus</i>. <i>Nature</i> 376, 765–768."
    doi: 10.1038/376765a0
    note: "Stripes added as the fish grows."
  - key: meinhardt1995
    text: "Meinhardt, H. (1995). <i>The Algorithmic Beauty of Sea Shells</i>. Springer."
    doi: 10.1007/978-3-662-13135-0
    note: "Shell pigment patterns as reaction-diffusion."
  - key: sick2006
    text: "Sick, S., Reinker, S., Timmer, J., Schlake, T. (2006). WNT and DKK determine hair follicle spacing through a reaction-diffusion mechanism. <i>Science</i> 314, 1447–1450."
    doi: 10.1126/science.1130088
    note: "Hair follicle spacing in mice, with named molecules."
  - key: raspopovic2014
    text: "Raspopovic, J., Marcon, L., Russo, L., Sharpe, J. (2014). Digit patterning is controlled by a Bmp-Sox9-Wnt Turing network modulated by morphogen gradients. <i>Science</i> 345, 566–570."
    doi: 10.1126/science.1252960
    note: "Fingers."
  - key: kondo2010
    text: "Kondo, S., Miura, T. (2010). Reaction-diffusion model as a framework for understanding biological pattern formation. <i>Science</i> 329, 1616–1620."
    doi: 10.1126/science.1179047
    note: "A review of the evidence, and of why the idea took long to be accepted."
  - key: murray1988
    text: "Murray, J. D. (1988). How the leopard gets its spots. <i>Scientific American</i> 258(3), 80–87."
    doi: 10.1038/scientificamerican0388-80
    note: "Size and shape of the body decide the pattern; written for a general reader."
  - key: murray1981
    text: "Murray, J. D. (1981). A pre-pattern formation mechanism for animal coat markings. <i>J. Theor. Biol.</i> 88, 161–199."
    doi: 10.1016/0022-5193(81)90334-9
    note: "The technical paper behind the 1988 article."
  - key: kaelin2012
    text: "Kaelin, C. B., Xu, X., Hong, L. Z., et al. (2012). Specifying and sustaining pigmentation patterns in domestic and wild cats. <i>Science</i> 337, 1536–1541."
    doi: 10.1126/science.1220893
    note: "Taqpep (mackerel and blotched, the king cheetah) and Edn3."
  - key: kaelin2021
    text: "Kaelin, C. B., McGowan, K. A., Barsh, G. S. (2021). Developmental genetics of color pattern establishment in cats. <i>Nat. Commun.</i> 12."
    doi: 10.1038/s41467-021-25348-2
    note: "Dkk4, ticked coats, and the pre-pattern in fetal skin."
  - key: toh2025
    text: "Toh, H., Au Yeung, W. K., Unoki, M., et al. (2025). A deletion at the X-linked ARHGAP36 gene locus is associated with the orange coloration of tortoiseshell and calico cats. <i>Curr. Biol.</i> 35, 2816–2825."
    doi: 10.1016/j.cub.2025.03.075
    note: "Orange, found in Japan."
  - key: kaelin2025
    text: "Kaelin, C. B., McGowan, K. A., Hutcherson, J. C., Barsh, G. S. (2025). Molecular and genetic characterization of sex-linked orange coat color in the domestic cat. <i>Curr. Biol.</i> 35, 2826–2836."
    doi: 10.1016/j.cub.2025.04.055
    note: "Orange, found independently in the United States."
  - key: young1984
    text: "Young, D. A. (1984). A local activator-inhibitor model of vertebrate skin patterns. <i>Math. Biosci.</i> 72, 51–58."
    doi: 10.1016/0025-5564(84)90060-9
  - key: wain
    text: "Louis Wain. <i>Wikipedia</i>, read on 29 November 2026."
    url: https://en.wikipedia.org/wiki/Louis_Wain
  - key: lyon1961
    text: "Lyon, M. F. (1961). Gene action in the X-chromosome of the mouse (<i>Mus musculus</i> L.). <i>Nature</i> 190, 372–373."
    doi: 10.1038/190372a0
    note: "X inactivation, the reason for calico patches."
  - key: david2014
    text: "David, V. A., Menotti-Raymond, M., Wallace, A. C., et al. (2014). Endogenous retrovirus insertion in the KIT oncogene determines White and White spotting in domestic cats. <i>G3</i> 4, 1881–1891."
    doi: 10.1534/g3.114.013425
    note: "White spotting."
---

<p class="has-doodle">{% doodle "color-palette" %}A tabby kitten is not born with a drawing on it. Before there is any fur, the skin of the embryo looks the same everywhere, and yet the stripes are decided there: where they run, how wide they are, how far apart. Something turns a uniform sheet of cells into a pattern. In 1952 Alan Turing proposed how {% cite "turing1952" %}.</p>

<div class="pair">
<figure id="fig-mackerel" style="--ar: 1.5">
<img src="/assets/img/cat-stripes-turing/mackerel.webp" alt="A mackerel tabby walking on snow, looking back: narrow dark stripes on its sides and legs, and dark rings on its tail." width="1000" height="666" loading="lazy">
<figcaption>A mackerel tabby: narrow stripes, evenly spaced, and rings on the tail. Photo by Von.grzanka, <a href="https://commons.wikimedia.org/wiki/File:Felis_catus-cat_on_snow.jpg">Wikimedia Commons</a>, CC BY-SA 3.0.</figcaption>
</figure>
<figure id="fig-wain-cigar" style="--ar: 0.675">
<img src="/assets/img/cat-stripes-turing/wain-cigar.webp" alt="A painted tabby cat in a collar and monocle, smoking a cigarette and looking pleased with itself." width="390" height="578" loading="lazy">
<figcaption>A tabby who has never asked where his stripes came from. Louis Wain, 1879, <a href="https://commons.wikimedia.org/wiki/File:Catwithacigar.jpg">Wikimedia Commons</a>, public domain.</figcaption>
</figure>
</div>

This post goes from Turing's idea to what geneticists have found in cats, with simulations along the way and a cat you can paint near the end.

## Turing's question

<div class="beside">
<figure id="fig-turing" class="portrait">
<img src="/assets/img/cat-stripes-turing/turing.webp" alt="Black and white portrait of Alan Turing in a suit and tie." width="600" height="800" loading="lazy">
<figcaption>Alan Turing in 1951. Photo by Elliott &amp; Fry, <a href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg">Wikimedia Commons</a>, public domain.</figcaption>
</figure>

Turing asked how an embryo that starts out nearly uniform can end up with spots, stripes or fingers. His answer needs two substances that react with each other and spread through the tissue, which he called {% term "t-morphogen", "morphogens" %}. Spreading alone evens things out, like a drop of ink in water. Turing showed that two substances that spread at different speeds and affect each other can do the opposite: a tiny random bump grows, and the tissue settles into a regular pattern of high and low concentration {% cite "turing1952" %}.

{% termcard "t-morphogen", "morphogen", "https://doi.org/10.1098/rstb.1952.0012", "Turing (1952)" %}A substance whose concentration tells cells what to become. Turing's paper uses the word for the two reacting substances.{% endtermcard %}

</div>

## Reaction plus diffusion

The model writes down two things for each substance: how fast it is made or destroyed where it is, the <span class="t-word t-react">reaction</span>, and how fast it spreads to its neighbours, the <span class="t-word t-diff">diffusion</span>. For a substance <i>u</i> that reacts with a second one, <i>v</i>:

<figure id="fig-rd">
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

The spreading term uses the {% term "t-laplacian", "Laplacian" %}, ∇²<i>u</i>. In a dip it is positive and fills the dip; on a peak it is negative and flattens the peak. Spreading on its own only evens things out, so a pattern also needs the reaction.

{% termcard "t-laplacian", "Laplacian", "https://www.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/laplacian/v/laplacian-intuition", "Khan Academy" %}The difference between the average of a point's neighbours and the point itself. Diffusion moves each point toward that average.{% endtermcard %}

## Activate near, inhibit far

In 1972 Alfred Gierer and Hans Meinhardt turned Turing's mathematics into a rule biologists could test. A pattern appears when one substance, the activator, boosts its own production and that of a second substance, the inhibitor, which suppresses the activator and spreads farther {% cite "gierer1972" %}.

<dl>
<dt class="has-doodle">{% doodle "creativity-idea-bulb" %}Activator</dt>
<dd>Makes more of itself and of the inhibitor. It spreads slowly, so it stays near where it started.</dd>
<dt>Inhibitor</dt>
<dd>Stops the activator. It spreads fast, so it reaches far.</dd>
</dl>

Picture a few fires in a dry forest, and firefighters who drive faster than the fire spreads. Each fire grows where it started, but the firefighters it calls arrive ahead of it and stop new fires nearby. The forest ends up with burned patches and gaps between them, at a distance set by how far the firefighters drive.

{% ref "fig-activate" %} draws the same story for one line of tissue.

<figure id="fig-activate">
<div class="sketch-box"><svg class="sketch" viewBox="0 0 760 196" role="img" aria-labelledby="ai-t ai-d" width="100%"><title id="ai-t">Activate near, inhibit far, in three steps</title><desc id="ai-d">Three panels: a small bump of activator; the bump grows tall and narrow while the inhibitor it makes spreads into a low, wide hump; beside the bump the inhibitor holds the activator down, and new bumps grow just beyond its reach.</desc><g><line x1="0" y1="156" x2="240" y2="156" stroke="var(--ink-faint)" stroke-width="1"/><polyline points="0.0,132.6 2.4,132.6 4.8,132.6 7.2,132.6 9.6,132.6 12.0,132.6 14.4,132.6 16.8,132.6 19.2,132.6 21.6,132.6 24.0,132.6 26.4,132.6 28.8,132.6 31.2,132.6 33.6,132.6 36.0,132.6 38.4,132.6 40.8,132.6 43.2,132.6 45.6,132.6 48.0,132.6 50.4,132.6 52.8,132.6 55.2,132.6 57.6,132.6 60.0,132.6 62.4,132.6 64.8,132.6 67.2,132.6 69.6,132.6 72.0,132.6 74.4,132.6 76.8,132.6 79.2,132.6 81.6,132.6 84.0,132.6 86.4,132.6 88.8,132.6 91.2,132.6 93.6,132.6 96.0,132.6 98.4,132.6 100.8,132.6 103.2,132.6 105.6,132.6 108.0,132.6 110.4,132.6 112.8,132.6 115.2,132.6 117.6,132.6 120.0,132.6 122.4,132.6 124.8,132.6 127.2,132.6 129.6,132.6 132.0,132.6 134.4,132.6 136.8,132.6 139.2,132.6 141.6,132.6 144.0,132.6 146.4,132.6 148.8,132.6 151.2,132.6 153.6,132.6 156.0,132.6 158.4,132.6 160.8,132.6 163.2,132.6 165.6,132.6 168.0,132.6 170.4,132.6 172.8,132.6 175.2,132.6 177.6,132.6 180.0,132.6 182.4,132.6 184.8,132.6 187.2,132.6 189.6,132.6 192.0,132.6 194.4,132.6 196.8,132.6 199.2,132.6 201.6,132.6 204.0,132.6 206.4,132.6 208.8,132.6 211.2,132.6 213.6,132.6 216.0,132.6 218.4,132.6 220.8,132.6 223.2,132.6 225.6,132.6 228.0,132.6 230.4,132.6 232.8,132.6 235.2,132.6 237.6,132.6 240.0,132.6" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><polyline points="0.0,127.4 2.4,127.4 4.8,127.4 7.2,127.4 9.6,127.4 12.0,127.4 14.4,127.4 16.8,127.4 19.2,127.4 21.6,127.4 24.0,127.4 26.4,127.4 28.8,127.4 31.2,127.4 33.6,127.4 36.0,127.4 38.4,127.4 40.8,127.4 43.2,127.4 45.6,127.4 48.0,127.4 50.4,127.4 52.8,127.4 55.2,127.4 57.6,127.4 60.0,127.4 62.4,127.4 64.8,127.4 67.2,127.4 69.6,127.4 72.0,127.4 74.4,127.4 76.8,127.4 79.2,127.4 81.6,127.4 84.0,127.4 86.4,127.4 88.8,127.4 91.2,127.4 93.6,127.4 96.0,127.4 98.4,127.3 100.8,127.0 103.2,126.3 105.6,124.9 108.0,122.5 110.4,118.8 112.8,114.1 115.2,109.2 117.6,105.4 120.0,104.0 122.4,105.4 124.8,109.2 127.2,114.1 129.6,118.8 132.0,122.5 134.4,124.9 136.8,126.3 139.2,127.0 141.6,127.3 144.0,127.4 146.4,127.4 148.8,127.4 151.2,127.4 153.6,127.4 156.0,127.4 158.4,127.4 160.8,127.4 163.2,127.4 165.6,127.4 168.0,127.4 170.4,127.4 172.8,127.4 175.2,127.4 177.6,127.4 180.0,127.4 182.4,127.4 184.8,127.4 187.2,127.4 189.6,127.4 192.0,127.4 194.4,127.4 196.8,127.4 199.2,127.4 201.6,127.4 204.0,127.4 206.4,127.4 208.8,127.4 211.2,127.4 213.6,127.4 216.0,127.4 218.4,127.4 220.8,127.4 223.2,127.4 225.6,127.4 228.0,127.4 230.4,127.4 232.8,127.4 235.2,127.4 237.6,127.4 240.0,127.4" fill="none" stroke="var(--pen)" stroke-width="2.6"/><text x="120.0" y="180" text-anchor="middle">a bump starts</text></g><g><line x1="260" y1="156" x2="500" y2="156" stroke="var(--ink-faint)" stroke-width="1"/><polyline points="260.0,137.8 262.4,137.8 264.8,137.8 267.2,137.8 269.6,137.8 272.0,137.8 274.4,137.8 276.8,137.8 279.2,137.8 281.6,137.7 284.0,137.7 286.4,137.7 288.8,137.6 291.2,137.6 293.6,137.5 296.0,137.4 298.4,137.3 300.8,137.1 303.2,136.9 305.6,136.7 308.0,136.4 310.4,136.0 312.8,135.6 315.2,135.1 317.6,134.5 320.0,133.7 322.4,132.9 324.8,131.9 327.2,130.7 329.6,129.4 332.0,128.0 334.4,126.4 336.8,124.6 339.2,122.7 341.6,120.6 344.0,118.4 346.4,116.0 348.8,113.6 351.2,111.1 353.6,108.6 356.0,106.1 358.4,103.7 360.8,101.4 363.2,99.2 365.6,97.1 368.0,95.4 370.4,93.8 372.8,92.6 375.2,91.7 377.6,91.2 380.0,91.0 382.4,91.2 384.8,91.7 387.2,92.6 389.6,93.8 392.0,95.4 394.4,97.1 396.8,99.2 399.2,101.4 401.6,103.7 404.0,106.1 406.4,108.6 408.8,111.1 411.2,113.6 413.6,116.0 416.0,118.4 418.4,120.6 420.8,122.7 423.2,124.6 425.6,126.4 428.0,128.0 430.4,129.4 432.8,130.7 435.2,131.9 437.6,132.9 440.0,133.7 442.4,134.5 444.8,135.1 447.2,135.6 449.6,136.0 452.0,136.4 454.4,136.7 456.8,136.9 459.2,137.1 461.6,137.3 464.0,137.4 466.4,137.5 468.8,137.6 471.2,137.6 473.6,137.7 476.0,137.7 478.4,137.7 480.8,137.8 483.2,137.8 485.6,137.8 488.0,137.8 490.4,137.8 492.8,137.8 495.2,137.8 497.6,137.8 500.0,137.8" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><polyline points="260.0,140.4 262.4,140.4 264.8,140.4 267.2,140.4 269.6,140.4 272.0,140.4 274.4,140.4 276.8,140.4 279.2,140.4 281.6,140.4 284.0,140.4 286.4,140.4 288.8,140.4 291.2,140.4 293.6,140.4 296.0,140.4 298.4,140.4 300.8,140.4 303.2,140.4 305.6,140.4 308.0,140.4 310.4,140.4 312.8,140.4 315.2,140.4 317.6,140.4 320.0,140.4 322.4,140.4 324.8,140.4 327.2,140.4 329.6,140.4 332.0,140.4 334.4,140.4 336.8,140.4 339.2,140.4 341.6,140.4 344.0,140.4 346.4,140.4 348.8,140.4 351.2,140.4 353.6,140.4 356.0,140.4 358.4,140.3 360.8,139.9 363.2,138.5 365.6,135.0 368.0,127.2 370.4,112.9 372.8,91.8 375.2,67.2 377.6,46.9 380.0,39.0 382.4,46.9 384.8,67.2 387.2,91.8 389.6,112.9 392.0,127.2 394.4,135.0 396.8,138.5 399.2,139.9 401.6,140.3 404.0,140.4 406.4,140.4 408.8,140.4 411.2,140.4 413.6,140.4 416.0,140.4 418.4,140.4 420.8,140.4 423.2,140.4 425.6,140.4 428.0,140.4 430.4,140.4 432.8,140.4 435.2,140.4 437.6,140.4 440.0,140.4 442.4,140.4 444.8,140.4 447.2,140.4 449.6,140.4 452.0,140.4 454.4,140.4 456.8,140.4 459.2,140.4 461.6,140.4 464.0,140.4 466.4,140.4 468.8,140.4 471.2,140.4 473.6,140.4 476.0,140.4 478.4,140.4 480.8,140.4 483.2,140.4 485.6,140.4 488.0,140.4 490.4,140.4 492.8,140.4 495.2,140.4 497.6,140.4 500.0,140.4" fill="none" stroke="var(--pen)" stroke-width="2.6"/><text x="380.0" y="180" text-anchor="middle">it grows, the inhibitor spreads</text></g><g><line x1="520" y1="156" x2="760" y2="156" stroke="var(--ink-faint)" stroke-width="1"/><polyline points="520.0,123.7 522.4,122.1 524.8,120.4 527.2,118.9 529.6,117.4 532.0,116.0 534.4,114.8 536.8,113.7 539.2,112.9 541.6,112.2 544.0,111.8 546.4,111.7 548.8,111.8 551.2,112.1 553.6,112.6 556.0,113.4 558.4,114.3 560.8,115.4 563.2,116.5 565.6,117.8 568.0,119.1 570.4,120.3 572.8,121.5 575.2,122.6 577.6,123.6 580.0,124.4 582.4,124.9 584.8,125.3 587.2,125.4 589.6,125.3 592.0,124.8 594.4,124.1 596.8,123.2 599.2,121.9 601.6,120.5 604.0,118.8 606.4,116.9 608.8,114.8 611.2,112.6 613.6,110.3 616.0,108.1 618.4,105.8 620.8,103.6 623.2,101.4 625.6,99.5 628.0,97.8 630.4,96.3 632.8,95.1 635.2,94.2 637.6,93.7 640.0,93.5 642.4,93.7 644.8,94.2 647.2,95.1 649.6,96.3 652.0,97.8 654.4,99.5 656.8,101.4 659.2,103.6 661.6,105.8 664.0,108.1 666.4,110.3 668.8,112.6 671.2,114.8 673.6,116.9 676.0,118.8 678.4,120.5 680.8,121.9 683.2,123.2 685.6,124.1 688.0,124.8 690.4,125.3 692.8,125.4 695.2,125.3 697.6,124.9 700.0,124.4 702.4,123.6 704.8,122.6 707.2,121.5 709.6,120.3 712.0,119.1 714.4,117.8 716.8,116.5 719.2,115.4 721.6,114.3 724.0,113.4 726.4,112.6 728.8,112.1 731.2,111.8 733.6,111.7 736.0,111.8 738.4,112.2 740.8,112.9 743.2,113.7 745.6,114.8 748.0,116.0 750.4,117.4 752.8,118.9 755.2,120.4 757.6,122.1 760.0,123.7" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><polyline points="520.0,143.0 522.4,143.0 524.8,142.9 527.2,142.7 529.6,141.8 532.0,139.6 534.4,134.6 536.8,125.4 539.2,111.8 541.6,96.1 544.0,83.1 546.4,78.0 548.8,83.1 551.2,96.1 553.6,111.8 556.0,125.4 558.4,134.6 560.8,139.6 563.2,141.8 565.6,142.7 568.0,142.9 570.4,143.0 572.8,143.0 575.2,143.0 577.6,143.0 580.0,143.0 582.4,143.0 584.8,143.0 587.2,143.0 589.6,143.0 592.0,143.0 594.4,143.0 596.8,143.0 599.2,143.0 601.6,143.0 604.0,143.0 606.4,143.0 608.8,143.0 611.2,143.0 613.6,143.0 616.0,143.0 618.4,142.9 620.8,142.5 623.2,141.1 625.6,137.6 628.0,129.8 630.4,115.5 632.8,94.4 635.2,69.8 637.6,49.5 640.0,41.6 642.4,49.5 644.8,69.8 647.2,94.4 649.6,115.5 652.0,129.8 654.4,137.6 656.8,141.1 659.2,142.5 661.6,142.9 664.0,143.0 666.4,143.0 668.8,143.0 671.2,143.0 673.6,143.0 676.0,143.0 678.4,143.0 680.8,143.0 683.2,143.0 685.6,143.0 688.0,143.0 690.4,143.0 692.8,143.0 695.2,143.0 697.6,143.0 700.0,143.0 702.4,143.0 704.8,143.0 707.2,143.0 709.6,143.0 712.0,142.9 714.4,142.7 716.8,141.8 719.2,139.6 721.6,134.6 724.0,125.4 726.4,111.8 728.8,96.1 731.2,83.1 733.6,78.0 736.0,83.1 738.4,96.1 740.8,111.8 743.2,125.4 745.6,134.6 748.0,139.6 750.4,141.8 752.8,142.7 755.2,142.9 757.6,143.0 760.0,143.0" fill="none" stroke="var(--pen)" stroke-width="2.6"/><path d="M640.0 22 H733.6 M640.0 18 V26 M733.6 18 V26" stroke="var(--ink)" stroke-width="1.3" fill="none"/><text x="686.8" y="16" text-anchor="middle" class="hand">reach</text><text x="640.0" y="180" text-anchor="middle">new bumps, one reach away</text></g></svg></div>
<figcaption>Activate near, inhibit far: the activator (solid) makes a bump and the inhibitor (dashed), which spreads wider. Beside the bump the inhibitor wins; just beyond its reach the activator can start again, so the bumps end up evenly spaced. A sketch, not a simulation.</figcaption>
</figure>

In 1984 D. A. Young reduced the rule to a grid of pigment cells, each either on or off. An "on" cell helps the cells close to it and holds back the cells in a ring farther out; the model has no explicit diffusion, only the two distances {% cite "young1984" %}. Changing how strong the hold-back is moves the pattern from mostly dark, through stripes, to spots {% cite "young1984" %}. In {% ref "fig-young" %} one cell's disc and ring are drawn over the skin at the same scale.

<figure id="fig-young">
<div class="taped lab" data-island="turing" data-fig="young">
<p class="question">What do the inhibitor's reach and strength do?</p>
<ol class="fig-steps js-only">
<li><span>Set how far the inhibitor reaches.</span><label class="slider">reach<input type="range" data-p="reach" min="3" max="10" step="0.5" value="6"><output data-val="reach">6 cells</output></label></li>
<li><span>Set how strong it is.</span><label class="slider">strength<input type="range" data-p="strength" min="0.6" max="2" step="0.05" value="1"><output data-val="strength">1.00</output></label></li>
</ol>
<div class="stage young">
<div class="pane"><div class="pane-name">a patch of skin, with one cell's rule on top</div><div class="layers"><canvas class="patch" width="96" height="96" aria-label="A patch of skin: dark cells are on, light cells are off"></canvas><canvas class="rule" width="576" height="576" aria-hidden="true"></canvas></div></div>
</div>
<p class="legend">white square: one cell · blue disc: the cells it helps · red ring: the cells it holds back · point at the skin to move it</p>
<div class="fig-foot js-only"><output aria-live="polite">Move a slider.</output></div>
</div>
<figcaption>Young's model on a patch of 96 by 96 cells whose edges wrap around, twelve rounds from the same random start each time. Without JavaScript the figure does not run.</figcaption>
</figure>

{% mnote %}Strength here is the ring's total hold-back against the disc's total help, so moving the reach changes the spacing and leaves the shape alone.{% endmnote %}

## A model you can run

The Gray-Scott model is a small chemical caricature with two substances, <i>u</i> and <i>v</i>, that John Pearson explored on a computer in 1993 {% cite "pearson1993" %}. <i>u</i> is fed into the dish at a rate <span class="t-word t-feed"><i>F</i></span>; <i>v</i> turns <i>u</i> into more <i>v</i>, and is removed at a rate <i>F</i> + <span class="t-word t-kill"><i>k</i></span>. Two numbers, <i>F</i> and <i>k</i>, decide almost everything: Pearson mapped them and found spots that divide, stripes, mazes, waves and spirals {% cite "pearson1993" %}. In {% ref "fig-dish" %} you move <i>F</i> and <i>k</i> on his map.

<figure id="fig-dish">
<div class="taped lab" data-island="turing" data-fig="dish">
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
<noscript><img src="/assets/img/cat-stripes-turing/stripes.png" alt="A still of the simulation: dark stripes and loops on a light ground." width="400" height="400"></noscript>
<p class="legend">the dish · dark = more <i>v</i></p></div>
<div class="js-only"><canvas class="pad" width="256" height="256" tabindex="0" aria-label="Map of F and k: up raises F, right raises k"></canvas>
<p class="pad-axes"><span>↑ <span class="t-word t-feed"><i>F</i></span> <span data-val="f">0.0300</span></span><span><span class="t-word t-kill"><i>k</i></span> <span data-val="k">0.0620</span> →</span></p></div>
</div>
<div class="fig-foot js-only"><output aria-live="polite">This is "spots". Click another named point on the map, or drag the marker.</output><button type="button" class="restart" data-action="pause">pause</button></div>
</div>
<figcaption>Gray-Scott in the browser, 160 by 160 cells, with Karl Sims' settings. The named points on the map are from Pearson's map. The simulation stops when the figure leaves the screen.</figcaption>
</figure>

{% mnote %}Strictly, many Gray-Scott patterns are not Turing patterns: Pearson notes that, with the spreading speeds he used, the model has no stable ones, though the ingredients are the same.{% endmnote %}

<figure id="fig-wain-play" class="cartoon wide">
<img src="/assets/img/cat-stripes-turing/wain-at-the-play.webp" alt="A theatre box full of cats in bows and frills, all staring wide-eyed at the stage." width="900" height="563" loading="lazy">
<figcaption>The audience after ten minutes in front of the dish. Louis Wain, "At the Play. An exciting moment", Raphael Tuck postcard, 1906, <a href="https://commons.wikimedia.org/wiki/File:Louis_Wain_Cats_at_the_play.jpg">Wikimedia Commons</a>, public domain.</figcaption>
</figure>

## Turing patterns in nature

Reaction-diffusion has been proposed, and in some cases tested, for patterns well beyond coats.

<figure id="fig-nature">
<div class="gallery">
<div><img src="/assets/img/cat-stripes-turing/angelfish.webp" alt="A young emperor angelfish, dark blue with white curved rings." width="800" height="533" loading="lazy"><p class="photo-cap">Young emperor angelfish. Vic Brincat, <a href="https://commons.wikimedia.org/wiki/File:Pomacanthus_imperator_juvenile.jpg">Wikimedia Commons</a>, CC BY 2.0.</p></div>
<div><img src="/assets/img/cat-stripes-turing/shell.webp" alt="A textile cone shell covered in white triangles on a brown net." width="800" height="600" loading="lazy"><p class="photo-cap">Textile cone shell. Jan Delsing, <a href="https://commons.wikimedia.org/wiki/File:Conus_textile_010.jpg">Wikimedia Commons</a>, public domain.</p></div>
</div>
<figcaption>Two patterns studied as reaction-diffusion.</figcaption>
</figure>

<dl>
<dt>Angelfish</dt>
<dd>In <i>Pomacanthus</i>, new stripes appear between the old ones as the fish grows, as a model on a growing body predicts {% cite "kondo1995" %}.</dd>
<dt>Sea shells</dt>
<dd>A shell grows at its edge, so its pattern is a record in time of a reaction along that edge {% cite "meinhardt1995" %}.</dd>
<dt>Hair follicles</dt>
<dd>In mice, the molecules WNT and DKK, an activator and its inhibitor, set how far apart follicles grow {% cite "sick2006" %}.</dd>
<dt>Fingers</dt>
<dd>A network of three signals, Bmp, Sox9 and Wnt, patterns the digits {% cite "raspopovic2014" %}.</dd>
</dl>

In a review in 2010, Shigeru Kondo and Takashi Miura called reaction-diffusion a standard among theories of biological pattern, and noted that many experimental biologists still did not accept it {% cite "kondo2010" %}.

## Size and shape matter

In 1981 James Murray proposed that one reaction-diffusion system could lay down the coat markings of many mammals {% cite "murray1981" %}, and in 1988 he explained the idea to a general audience {% cite "murray1988" %}. In his model the same chemistry gives different patterns on bodies of different size and shape:

- On a very small body no pattern forms. Small animals such as the mouse are uniform, mid-sized ones such as the leopard are patterned, and very large ones such as the elephant are uniform again {% cite "murray1988" %}.
- When a spotted surface gets thin enough, the spots turn into stripes. So a spotted animal can have a striped tail, but a striped animal cannot have a spotted tail. The leopard's spots reach almost to the tip of its tail, the cheetah and the jaguar have striped tail ends, and the genet's tail is striped all along {% cite "murray1988" %}. The cat in {% ref "fig-mackerel" %} has rings on its tail too.

<figure id="fig-tail">
<div class="taped"><img src="/assets/img/cat-stripes-turing/tail-young.png" alt="A tail drawn from the side, wide at the base on the left and narrowing to a tip on the right: round dark spots on the wide part, then bands across the tail toward the tip." width="908" height="130" loading="lazy"></div>
<figcaption>Young's rule from {% ref "fig-young" %} on a tail that narrows, base on the left: spots where the tail is wide, rings once it is only a few spots around. The tail is computed as a tube whose cells wrap around, and seen from one side; <code>tools/tail-young.py</code> makes the image.</figcaption>
</figure>

## What the cat's genes say

Cat genetics now gives the model real molecules to point at.

<figure id="tab-genes" data-kind="table">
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

<figure id="fig-coats">
<div class="gallery">
<div><img src="/assets/img/cat-stripes-turing/blotched.webp" alt="Close-up of a blotched tabby's side: a dark round blotch circled by a wide dark ring, like a target." width="1000" height="691" loading="lazy"><p class="photo-cap">Blotched: the "bullseye" on the side. ContraCircuit, <a href="https://commons.wikimedia.org/wiki/File:Blotched_tabby_bullseye.jpg">Wikimedia Commons</a>, CC0.</p></div>
<div><img src="/assets/img/cat-stripes-turing/ticked.webp" alt="Two Abyssinian kittens in a green blanket, their coats an even ticked brown with no stripes on the body." width="1000" height="627" loading="lazy"><p class="photo-cap">Ticked: Abyssinian kittens. Aleksandr Markin, <a href="https://commons.wikimedia.org/wiki/File:Abyssinian_cat_(8435140773).jpg">Wikimedia Commons</a>, CC BY-SA 2.0.</p></div>
</div>
<figcaption>Taqpep changed in the first cat, Dkk4 in the second. Compare both with the mackerel in {% ref "fig-mackerel" %}.</figcaption>
</figure>

The pattern forms in two stages {% cite "kaelin2012, kaelin2021" %}. First, in the fetal skin, before there is hair, a periodic pre-pattern appears: regions of thicker skin where certain genes are active. Kaelin and colleagues found molecules there that act together as activators and inhibitors, as Turing's theory expects, with Dkk4 among them {% cite "kaelin2021" %}. Later, the hair follicles in the marked regions make dark pigment, through Edn3 {% cite "kaelin2012" %}. {% ref "fig-stages" %} draws them in three panels from one run of the dish's model.

<figure id="fig-stages">
<div class="taped" data-island="turing" data-fig="stages">
<div class="panels3">
<div class="pane"><div class="pane-name">fetal skin: the pre-pattern</div><canvas width="240" height="160" aria-label="Skin with darker bands where the pre-pattern is high"></canvas></div>
<div class="pane"><div class="pane-name">follicles: Edn3 on or off</div><canvas width="240" height="160" aria-label="A grid of follicles; the ones on the dark bands are filled"></canvas></div>
<div class="pane"><div class="pane-name">fur: dark or light hair</div><canvas width="240" height="160" aria-label="Short hair strokes, dark on the bands and light elsewhere"></canvas></div>
</div>
</div>
<figcaption>The two stages of a tabby coat, after Kaelin and colleagues: in the fetal skin, signals such as WNT and its inhibitor Dkk4 leave a periodic pre-pattern; later the follicles in the marked regions switch on Edn3 and make dark hair. The pre-pattern is drawn from the dish's model with stripes stretched one way. Without JavaScript the panels are empty.</figcaption>
</figure>

## The rest of the coat

Three other features of a cat's coat come from mechanisms unrelated to Turing's:

<dl>
<dt>Orange</dt>
<dd>One gene on the X chromosome, ARHGAP36, switches the hair to the orange pigment. Two groups, in Japan and in the United States, found it independently in 2025 {% cite "toh2025, kaelin2025" %}. An orange cat still has a tabby pattern, just in orange.</dd>
<dt>Calico patches</dt>
<dd>In each early cell of a female embryo, one of the two X chromosomes is switched off at random, and every patch descends from one cell {% cite "lyon1961" %}.</dd>
<dt>White spots</dt>
<dd>They come from the KIT gene, which pigment cells need in order to spread over the body {% cite "david2014" %}. Where the cells do not arrive, the hair stays white.</dd>
</dl>

<figure id="fig-rest">
<div class="gallery">
<div><img src="/assets/img/cat-stripes-turing/orange-and-tabby.webp" alt="An orange tabby and a brown tabby walking side by side on a paved path." width="1000" height="613" loading="lazy"><p class="photo-cap">Orange and brown, both tabby. Laitche, <a href="https://commons.wikimedia.org/wiki/File:Tabby_cats_of_%C5%8Cizumi_Ryokuchi_Park,_January_2019_-_8816.jpg">Wikimedia Commons</a>, CC BY-SA 4.0.</p></div>
<div><img src="/assets/img/cat-stripes-turing/calico.webp" alt="A calico cat in tall grass, with patches of black, orange and white." width="722" height="1000" loading="lazy"><p class="photo-cap">Calico. Serena, <a href="https://commons.wikimedia.org/wiki/File:Calico_cat_named_Iris-zenera-04.jpg">Wikimedia Commons</a>, CC BY-SA 2.0.</p></div>
</div>
<figcaption>Orange comes from one gene; calico patches from X inactivation, the white from KIT.</figcaption>
</figure>

{% mnote %}The orange and black patches need two X chromosomes, one with orange and one without. That is why calico cats are almost always female.{% endmnote %}

## Bonus: paint your cat

Each of the three settings below matches one mechanism from this post. The stripes come from the dish's model, so they are an illustration: a real cat uses Wnt, Dkk4 and Taqpep, not <i>u</i> and <i>v</i>.

<figure id="fig-cat">
<div class="taped lab" data-island="turing" data-fig="cat">
<p class="question">What does your cat look like?</p>
<div class="composer">
<canvas class="sim cat" width="480" height="480" aria-label="Your cat"></canvas>
<div>
<div class="layer"><p><b>Colour</b>black or orange pigment; grey is a diluted black; tortoiseshell is the X mosaic, not Turing</p><div class="ctrl-options" role="group" aria-label="Colour"><button type="button" data-color="black" aria-pressed="true"><span class="swatch" style="background:#1f1b18"></span>black</button><button type="button" data-color="grey" aria-pressed="false"><span class="swatch" style="background:#545c66"></span>grey</button><button type="button" data-color="orange" aria-pressed="false"><span class="swatch" style="background:#b4561e"></span>orange</button><button type="button" data-color="tortie" aria-pressed="false"><span class="swatch" style="background:linear-gradient(90deg,#1f1b18 50%,#b4561e 50%)"></span>tortoiseshell</button></div></div>
<div class="layer"><p><b>Tabby</b>reaction-diffusion; Taqpep and Dkk4 change it</p><div class="ctrl-options" role="group" aria-label="Tabby pattern"><button type="button" data-pattern="mackerel" aria-pressed="true">mackerel</button><button type="button" data-pattern="blotched" aria-pressed="false">blotched</button><button type="button" data-pattern="spotted" aria-pressed="false">spotted</button><button type="button" data-pattern="ticked" aria-pressed="false">ticked</button></div></div>
<div class="layer"><p><b>White</b>KIT; not Turing</p><label class="slider">white<input type="range" data-p="white" min="0" max="1" step="0.05" value="0"><output>0%</output></label></div>
</div>
</div>
<div class="fig-foot js-only"><output aria-live="polite">Your cat: black, mackerel tabby.</output><button type="button" class="restart" data-action="random">surprise me</button><button type="button" class="restart" data-action="save">save as image</button></div>
</div>
<figcaption>The cat composer. The address bar keeps your settings, so a link brings the same cat back; the image is made in your browser. Without JavaScript the composer does not run.</figcaption>
</figure>

## Limits

The model in this post is a caricature. Real skin has many interacting molecules, cells that move, and a body that grows and curves while the pattern forms; <i>u</i> and <i>v</i> stand for none of them in particular. Simple two-substance models are hard to match to real molecules, which is part of why the idea took decades to be accepted {% cite "kondo2010" %}. What it keeps is the logic: activation near, inhibition far, and a spacing set by the chemistry alone.

<figure id="fig-wain-phrenology" class="cartoon">
<img src="/assets/img/cat-stripes-turing/wain-phrenology.webp" alt="A pen drawing of a cat in a smock feeling the bumps on the head of a worried cat, under signs advertising consulting hours." width="560" height="855" loading="lazy">
<figcaption>Seeing a pattern is easy; a model of it still has to be tested on the animal. Louis Wain, "Phrenology", 1911, <a href="https://commons.wikimedia.org/wiki/File:Phrenology_1911.jpg">Wikimedia Commons</a>, public domain.</figcaption>
</figure>

## A curiosity: Louis Wain's cats

Every cartoon in this post is by Louis Wain (1860-1939), an English illustrator best known for cats that behave like people. He illustrated more than a hundred children's books, and over 1,100 of his pictures were printed as postcards {% cite "wain" %}. In 1924 his sisters had him certified insane, and he spent the rest of his life in mental hospitals, at Springfield, then Bethlem, then Napsbury from 1930 {% cite "wain" %}.

He kept painting cats there, and some of them dissolve into symmetric, brightly coloured patterns. In 1939 the psychiatrist Walter Maclay found a few of these paintings in a shop, put them in order and read the sequence as Wain's decline through schizophrenia. The paintings were not dated, though, and at Napsbury Wain was still painting cats in his old style alongside the abstract ones {% cite "wain" %}.

<figure id="fig-wain">
<div class="gallery">
<div><img src="/assets/img/cat-stripes-turing/wain-happy.webp" alt="A drawing of a grinning white cat's face, with the words I am happy because every one loves me." width="700" height="740" loading="lazy"><p class="photo-cap">"I Am Happy Because Everybody Loves Me", about 1928. <a href="https://commons.wikimedia.org/wiki/File:I_Am_Happy_Because_Everybody_Loves_Me_by_Louis_Wain,_c._1928.jpg">Wikimedia Commons</a>, public domain.</p></div>
<div><img src="/assets/img/cat-stripes-turing/wain-six-cats.webp" alt="Six cat paintings in a grid, from a realistic cat face to cats made of ever more intricate, colourful, symmetric patterns." width="500" height="426" loading="lazy"><p class="photo-cap">Six cats by Wain, arranged from realistic to abstract. <a href="https://commons.wikimedia.org/wiki/File:Wain_cats_6.jpg">Wikimedia Commons</a>, public domain.</p></div>
</div>
<figcaption>Two late Louis Wains: a grinning cat, and cats turning into patterns. The order of the six is someone's arrangement, not a dated sequence.</figcaption>
</figure>

## Try it

1. In {% ref "fig-dish" %}, click "spots" on the map, then drag the marker slowly upward (more <i>F</i>) and watch the spots change shape.
2. On "stripes", draw a line across the pattern. The stripes grow back around it at the same spacing: the spacing belongs to the chemistry.
3. In {% ref "fig-cat" %}, make a mackerel tabby, then switch to blotched. That is the change a broken Taqpep makes {% cite "kaelin2012" %}.

## Go deeper

**Inspirations**

- [Karl Sims, Reaction-Diffusion Tutorial](https://www.karlsims.com/rd.html): the clearest explanation of Gray-Scott in code; the dish uses his settings.
- [Robert Munafo, xmorphia](http://mrob.com/pub/comp/xmorphia/): the whole map of <i>F</i> and <i>k</i>, one pattern per point; the map in {% ref "fig-dish" %} is a small version of the idea.
- [Jason Webb, Reaction-Diffusion Playground](https://jasonwebb.github.io/reaction-diffusion-playground/): many presets and drawing tools.
- [Bret Victor, Explorable Explanations](https://worrydream.com/ExplorableExplanations/): the idea of a text whose numbers you can change.
- [Piotr Migdał, Equations explained colorfully](https://github.com/stared/equations-explained-colorfully): the coloured terms you can point at.
- [Nicky Case](https://ncase.me) and [Bartosz Ciechanowski](https://ciechanow.ski): explanations you learn by touching.

**Background**

- [Murray's 1988 article](https://doi.org/10.1038/scientificamerican0388-80): short and full of animals; the easiest way into the tail argument.
- [Kondo and Miura's review](https://doi.org/10.1126/science.1179047): the evidence up to 2010, for readers who want the biology.
- [Hohman and colleagues, Communicating with interactive articles](https://distill.pub/2020/communicating-with-interactive-articles/): why predicting before seeing helps you remember.

## References

{% bibliography %}
