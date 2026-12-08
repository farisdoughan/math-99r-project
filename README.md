# Visualizing Edges in Images

Faris Doughan · Mathematics 99r, Harvard University · Fall 2026

Interactive companion to the paper. The page starts with a complete response, an eight-image gallery, and controls for the operator, resolution, noise, smoothing, and edge threshold. Uploads and image processing stay in the browser. No dependencies, external fonts, analytics, or remote image requests.

## Run and test

Run `npm start`, then open http://127.0.0.1:4173. Run `npm test` for the numerical tests. Static hosting, including GitHub Pages, also works.

## Examples

Eight locally drawn examples: a curved boundary, shapes and corners, oblique edges, concentric rings, texture and shadow, printed text, a step and ramp, and a drawn window facade. These are synthetic images, not photographs. The curved boundary is a new comparison example, not a reproduction of the paper's original figure (that asset has not been supplied).

## Operators and conventions

All masks use the paper's weighted-sum convention without flipping, unit pixel spacing, and nearest-value replicate padding. Intensities are 0–255, with grayscale rounded from 0.2126R + 0.7152G + 0.0722B; transparent pixels are composited over white. Noise is seeded Gaussian noise, clipped to the display range; the slider also reports its standard deviation on the [0,1] scale.

- Roberts: R₁ = [1,0;0,−1], R₂ = [0,1;−1,0]. Magnitude is √(r₁²+r₂²)/√2. Its response belongs at the center of the 2×2 cell anchored at the selected pixel. For nonmaximum suppression, Cartesian components are (r₂−r₁)/2 and (−r₁−r₂)/2.
- Prewitt: the paper's horizontal and vertical masks normalized by 1/6.
- Sobel: the paper's horizontal and vertical masks normalized by 1/8. Signed X and Y responses are also available.
- Central difference X: [−1,0,1]/2.
- Kirsch: maximum signed response over eight compass masks with three coefficients 5, five coefficients −3, and center 0. The pixel calculation shows the winning mask.
- Four-neighbor Laplacian: [0,1,0;1,−4,1;0,1,0], applied to the noisy image without smoothing.
- Eight-neighbor Laplacian: [1,1,1;1,−8,1;1,1,1]/3, also without smoothing.
- LoG: four-neighbor Laplacian after Gaussian smoothing. This is a discrete approximation, rather than direct sampling of the continuous LoG kernel.
- DoG: f_(kσ) − f_σ. The displayed numerical response is the raw difference. The continuous normalization used in the paper is 1/((k−1)σ²).
- Gaussian smoothing alone is also available.

The Gaussian is sampled on [−⌈3σ⌉,⌈3σ⌉], normalized, and applied separably. Gradient and Kirsch methods allow σ=0. LoG, DoG, and Gaussian-only use a minimum σ of 0.5 pixels; the effective value is displayed. The smoothing control is disabled for the two unsmoothed Laplacians.

Magnitude images are scaled to their own maximum. Signed responses use blue for negative, ivory for zero, and orange for positive, scaled by their own maximum absolute value. Gaussian-only displays intensities directly. Display rescaling does not alter numerical values in the pixel inspector.

## Edge maps

Roberts, Prewitt, and Sobel retain local magnitude maxima along their gradient direction, quantized to four axes, above a relative threshold. Signed Sobel components, central difference, and Kirsch use magnitude thresholding without suppression. Laplacian, LoG, and DoG maps compare opposite-sign horizontal and vertical neighbors; pairs whose difference exceeds threshold × max|response| mark the endpoint with the smaller absolute response. Exact-zero samples are not separately traced. There is no double-threshold hysteresis, so this is not a complete Canny implementation.

Play, step, reset, or scrub to inspect the scan. Clicking the input selects a pixel and reveals the response up to that position. Resolution changes resample the source to the selected width, with height capped at 1,024 pixels.

## Sources

Mask definitions follow the supplied paper and its references: Szeliski, *Computer Vision: Algorithms and Applications*, second edition (2022); Marr and Hildreth, *Theory of Edge Detection* (1980); and Girod's [Stanford EE368 edge detection lecture](https://web.stanford.edu/class/ee368/Handouts/Lectures/2019_Winter/11-EdgeDetection.pdf). Implementation choices, padding, finite Gaussian support, display scaling, and edge selection rules are documented above.
