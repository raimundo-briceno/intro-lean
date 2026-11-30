window.LEAN_TALK_DEMOS = {
  "curry-howard": {
    "title": "Curry–Howard: el lema como función",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "example (f : Nat → Nat)\n    (hf : ∀ n, f (f n) = n) :\n    ∀ m, ∃ n, f n = m :=\n  fun m => ⟨f m, hf m⟩",
    "help": "fun m => introduce el argumento; ⟨f m, hf m⟩ construye la prueba existencial. Inspecciona los tipos en Infoview. Cerrar y reabrir conserva las ediciones."
  },
  "leansearch": {
    "title": "LeanSearch",
    "subtitle": "Buscar resultados en Mathlib · requiere conexión",
    "url": "https://leansearch.net/",
    "help": "Busca resultados de Mathlib en lenguaje natural. La flecha vuelve a la lámina; cerrar y reabrir conserva la consulta y los resultados. ↗ abre LeanSearch en otra pestaña."
  },
  "lean-copilot": {
    "title": "Lean Copilot",
    "subtitle": "Página oficial del proyecto · requiere conexión",
    "url": "https://leandojo.org/leancopilot.html",
    "help": "Presentación y demostración de Lean Copilot. La flecha vuelve a la lámina; cerrar y reabrir conserva el estado de la página. ↗ abre el sitio oficial en otra pestaña."
  },
  "mehta-paper": {
    "title": "Artículo de Mehta (CPP 2023)",
    "subtitle": "Formalising Sharkovsky’s Theorem (Proof Pearl) · PDF oficial de ACM",
    "embeddedPdf": "mehta-paper",
    "url": "https://doi.org/10.1145/3573105.3575689",
    "help": "PDF incluido en la presentación, disponible sin conexión. La flecha vuelve a la lámina; cerrar conserva la lectura. ↗ abre la publicación en ACM."
  },
  "sharkovsky-zulip": {
    "title": "Conversación en Zulip sobre Sharkovsky",
    "subtitle": "Archivo de la comunidad Lean · requiere conexión",
    "url": "https://leanprover-community.github.io/archive/stream/113488-general/topic/Sharkovsky%27s.20Theorem.html",
    "help": "La flecha de retorno vuelve a la lámina. Cerrar y reabrir conserva la página y el desplazamiento. También puedes abrir la conversación en otra pestaña."
  },
  "pfr-blueprint": {
    "title": "PFR: blueprint de la demostración",
    "subtitle": "teorth.github.io/pfr · requiere conexión",
    "url": "https://teorth.github.io/pfr/blueprint/",
    "help": "Explora la exposición matemática y sus enlaces al código Lean. Al cerrar y reabrir se conserva la página y el desplazamiento. La flecha de retorno vuelve a la lámina; «Abrir en una pestaña» abre el inicio del blueprint por separado."
  },
  "pfr-graph": {
    "title": "PFR: grafo real de dependencias",
    "subtitle": "teorth.github.io/pfr · requiere conexión",
    "url": "https://teorth.github.io/pfr/blueprint/dep_graph_document.html",
    "help": "Explora los nodos y consulta la leyenda del grafo. Al cerrar y reabrir se conserva el estado del visor. La flecha de retorno vuelve a la lámina; «Abrir en una pestaña» abre el grafo inicial por separado."
  },
  "sharkovsky3": {
    "title": "Sharkovsky: original de Bhavik Mehta (Lean 3.48.0)",
    "subtitle": "Original Lean 3 abierto en Lean 4.36.0 local",
    "help": "Archivo original completo, abierto deliberadamente en Lean 4 para mostrar la incompatibilidad. El primer import usa data.nat.parity, de Lean 3. Los errores aquí no refutan el teorema ni prueban un fallo en su entorno histórico. El código se carga desde sharkovsky3.lean al generar la presentación."
  },
  "sharkovsky4": {
    "title": "Sharkovsky: traducción a Lean 4.34.0",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "help": "Traducción completa comprobada con Lean/Mathlib 4.34.0 en su proyecto original y con Lean 4.36.0 en el entorno fijado del visor. La etiqueta 4.34.0 corresponde al proyecto original. El servidor local conserva las dependencias por commit, sin seguir Stable Release. Cerrar y reabrir conserva el editor."
  },
  "opening": {
    "title": "El cuadrado de una suma",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\nexample (a b : ℝ) :\n    (a + b) ^ 2 = a ^ 2 + 2 * a * b + b ^ 2 := by\n  ring",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "types": {
    "title": "Inspeccionar tipos con #check",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "#check (7 : Nat)\n#check Nat\n#check (fun n : Nat => n + 1)\n#check (2 + 2 = 4)",
    "help": "Inspecciona los tipos y los mensajes que produce #check. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "term": {
    "title": "Una prueba escrita como término",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "example (P Q : Prop) : P ∧ Q → Q ∧ P :=\n  fun h => ⟨h.2, h.1⟩\n\n-- La misma prueba, ahora con un nombre reutilizable.\ntheorem conjuncion_conmuta (P Q : Prop) : P ∧ Q → Q ∧ P :=\n  fun h => ⟨h.2, h.1⟩\n\n-- Reutilizamos el resultado por su nombre.\nexample (P Q : Prop) (h : P ∧ Q) :\n    Q ∧ P :=\n  conjuncion_conmuta P Q h",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "tactics": {
    "title": "La misma prueba mediante tácticas",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "example (P Q : Prop) : P ∧ Q → Q ∧ P := by\n  intro h\n  constructor\n  · exact h.2\n  · exact h.1",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "arithmetic": {
    "title": "Distributividad sin Mathlib",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "example (a b : Nat) :\n    (a + b) * (a + b) =\n      a * a + a * b + (b * a + b * b) := by\n  rw [Nat.add_mul, Nat.mul_add, Nat.mul_add]",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "mathlib": {
    "title": "El cálculo con Mathlib",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\n-- El mismo enunciado que antes, ahora con ring.\nexample (a b : Nat) :\n    (a + b) * (a + b) =\n      a * a + a * b + (b * a + b * b) := by\n  ring\n\n-- Regresamos al ejemplo inicial.\nexample (a b : ℝ) :\n    (a + b) ^ 2 = a ^ 2 + 2 * a * b + b ^ 2 := by\n  ring\n\n-- También podemos aplicar un lema de la biblioteca.\nexample (a b : ℝ) :\n    (a + b) ^ 2 = a ^ 2 + 2 * a * b + b ^ 2 := by\n  exact add_sq a b",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "calculus": {
    "title": "De la derivada a la monotonía",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef NoDecreciente\n    (f : ℝ → ℝ) : Prop :=\n  ∀ a b, a ≤ b → f a ≤ f b\n\nexample (f : ℝ → ℝ)\n    (hf : Differentiable ℝ f)\n    (hpos : ∀ x, 0 ≤ deriv f x) :\n    NoDecreciente f := by\n  have hmono : Monotone f :=\n    monotone_of_deriv_nonneg hf hpos\n  intro a b hab\n  exact hmono hab",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "domains": {
    "title": "Naturales y enteros",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "example : (2 : Nat) - 3 = 0 := rfl\n\nexample : (2 : Int) - 3 = -1 := rfl",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "polynomial": {
    "title": "El polinomio: una prueba corregida",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\n-- Adaptación del ejemplo 2.1 de Bastounis, Circelli y Hansen (2026).\n-- La prueba usa la factorización correcta; no valida el argumento original.\ntheorem polinomio_no_negativo (x : ℝ) (hx : -1 ≤ x) :\n    0 ≤ x ^ 3 - x ^ 2 - x + 1 := by\n  have hfactor :\n      x ^ 3 - x ^ 2 - x + 1 = (x - 1) ^ 2 * (x + 1) := by\n    ring\n  rw [hfactor]\n  exact mul_nonneg (sq_nonneg (x - 1)) (by linarith)",
    "help": "ring comprueba la factorización; mul_nonneg combina los signos. Código adaptado para la charla. «Restablecer ejemplo» descarta tus cambios."
  },
  "axioms": {
    "title": "Dependencias axiomáticas",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "theorem conjuncion_conmuta (P Q : Prop) :\n    P ∧ Q → Q ∧ P := by\n  intro h\n  exact ⟨h.2, h.1⟩\n\n#print axioms conjuncion_conmuta",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "induction": {
    "title": "Una prueba por inducción",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "example (n : Nat) : 0 + n = n := by\n  induction n with\n  | zero => rfl\n  | succ n ih =>\n    rw [Nat.add_succ, ih]\n\nexample (n : Nat) : 0 + n = n :=\n  Nat.zero_add n",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "inequality": {
    "title": "Una idea matemática y nlinarith",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ntheorem desigualdad_elemental (x y : ℝ) :\n    2 * x * y ≤ x ^ 2 + y ^ 2 := by\n  nlinarith [sq_nonneg (x - y)]\n\n#print axioms desigualdad_elemental",
    "help": "Mueve el cursor por la prueba para ver el estado de los objetivos. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "stacks": {
    "title": "El Stacks Project en Lean",
    "subtitle": "stacks.axiommath.ai · requiere conexión",
    "url": "https://stacks.axiommath.ai/",
    "help": "Inicio en Home. Desde Graph puedes explorar el diagrama y elegir City; Library permite consultar declaraciones. Al volver a la lámina se conserva el mismo visor."
  },
  "nng": {
    "title": "Natural Number Game",
    "subtitle": "Lean Game Server · requiere conexión",
    "url": "https://adam.math.hhu.de/#/g/leanprover-community/nng4",
    "help": "Empieza por «Tutorial World». Lee el objetivo y las herramientas disponibles. Para volver a la charla, usa el botón superior."
  },
  "games": {
    "title": "Lean Game Server",
    "subtitle": "adam.math.hhu.de · requiere conexión",
    "url": "https://adam.math.hhu.de/#/",
    "help": "Elige Natural Number Game para comenzar con los números naturales. La flecha de retorno vuelve a la lámina y conserva el QR y «Gracias.». Cerrar y reabrir conserva el estado del portal y del juego."
  },
  "pythagoras": {
    "title": "Pitágoras por disección: reglas de área explícitas",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\n/-\nPITÁGORAS POR DISECCIÓN, CON REGLAS DE ÁREA EXPLÍCITAS\n\nEsta es una prueba RELATIVA a las reglas geométricas declaradas abajo.\nLa longitud es primitiva: no se define mediante una raíz ni mediante una norma.\nLas coordenadas solo describen los vértices, los giros y la alineación.\nEl área triangular es orientada para poder expresar la aditividad sin casos.\nEn la orientación de la figura las cinco piezas tienen área positiva.\n\nSe asumen reglas generales: simetrías y cortes del área, invariancia por giros,\nárea de un triángulo rectángulo y área de un cuadrado. La identidad de áreas\nde ESTA disección se demuestra a partir de esas reglas, no se supone.\nNo se deducen aquí las reglas elementales desde los axiomas de Euclides.\n\nBuscar «theorem pitagoras» al final para comenzar por la conclusión.\nATENCIÓN: #print axioms no enumera las premisas de un argumento g : ReglasAreas.\nPor eso mostramos también #check @pitagoras y #print ReglasAreas.\n-/\n\nnamespace PitagorasPorAreas\nabbrev Punto := ℝ × ℝ\n\ndef giro90 (u : Punto) : Punto := (-u.2, u.1)\ndef giro (s : ℝ) (Z : Punto) : Punto := (s - Z.2, Z.1)\ndef alineados (A B C : Punto) : Prop :=\n  (B.1-A.1)*(C.2-A.2) = (B.2-A.2)*(C.1-A.1)\n\n-- Las cuatro posiciones de las hipotenusas, como en la figura.\ndef P (a _b : ℝ) : Punto := (a,0)\ndef Q (a b : ℝ) : Punto := (a+b,a)\ndef R (a b : ℝ) : Punto := (b,a+b)\ndef S (_a b : ℝ) : Punto := (0,b)\n\n-- Todas las premisas geométricas están a la vista, sin usar `axiom` ni `sorry`.\n-- Los campos siguientes son HIPÓTESIS del teorema, no lemas ya demostrados.\nstructure ReglasAreas where\n  longitud : Punto → ℝ\n  areaT : Punto → Punto → Punto → ℝ\n  longitud_no_negativa : ∀ u, 0 ≤ longitud u\n  longitud_horizontal : ∀ s : ℝ, 0 ≤ s → longitud (s,0) = s\n  longitud_giro : ∀ u, longitud (giro90 u) = longitud u\n  area_invertir : ∀ A B C, areaT A B C = -areaT A C B\n  area_corte : ∀ A B C D,\n    areaT A B C + areaT A C D = areaT A B D + areaT B C D\n  area_alineados : ∀ A B C, alineados A B C → areaT A B C = 0\n  area_giro : ∀ s A B C, areaT (giro s A) (giro s B) (giro s C) = areaT A B C\n  area_rectangulo_mitad : ∀ a b : ℝ, 0 ≤ a → 0 ≤ b →\n    areaT (0,0) (a,0) (0,b) = a*b/2\n  area_cuadrado : ∀ Z u : Punto,\n    areaT Z (Z+u) (Z+u+giro90 u) + areaT Z (Z+u+giro90 u) (Z+giro90 u)\n      = longitud u ^ 2\n\ndef areaQ (g : ReglasAreas) (A B C D : Punto) : ℝ :=\n  g.areaT A B C + g.areaT A C D\n\n-- Los números a y b son las longitudes de los dos catetos.\ntheorem catetos (g : ReglasAreas) (a b : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) :\n    g.longitud (P a b) = a ∧ g.longitud (S a b) = b := by\n  constructor\n  · exact g.longitud_horizontal a ha\n  · have hs : S a b = giro90 (b,0) := by simp [S,giro90]\n    rw [hs,g.longitud_giro,g.longitud_horizontal b hb]\n\n-- El área de un triángulo puede expresarse por los tres bordes respecto de O.\ntheorem area_por_bordes (g : ReglasAreas) (O A B C : Punto) :\n    g.areaT A B C = g.areaT O A B + g.areaT O B C + g.areaT O C A := by\n  linarith [g.area_corte O A B C, g.area_invertir O A C]\n\n-- Regla general de disección de un cuadrilátero mediante un punto en cada lado.\n-- Las aristas interiores se cancelan. Las hipótesis son de alineación, no de áreas.\ntheorem cortar_cuadrilatero (g : ReglasAreas) (A B C D P Q R S : Punto)\n    (hP : alineados A P B) (hQ : alineados B Q C)\n    (hR : alineados C R D) (hS : alineados D S A) :\n    areaQ g A B C D = g.areaT A P S + g.areaT B Q P +\n      g.areaT C R Q + g.areaT D S R + areaQ g P Q R S := by\n  have h1 := g.area_alineados A P B hP\n  have h2 := g.area_alineados B Q C hQ\n  have h3 := g.area_alineados C R D hR\n  have h4 := g.area_alineados D S A hS\n  unfold areaQ\n  rw [area_por_bordes g (0,0) A P B] at h1\n  rw [area_por_bordes g (0,0) B Q C] at h2\n  rw [area_por_bordes g (0,0) C R D] at h3\n  rw [area_por_bordes g (0,0) D S A] at h4\n  rw [area_por_bordes g (0,0) A B C, area_por_bordes g (0,0) A C D,\n    area_por_bordes g (0,0) A P S, area_por_bordes g (0,0) B Q P,\n    area_por_bordes g (0,0) C R Q, area_por_bordes g (0,0) D S R,\n    area_por_bordes g (0,0) P Q R, area_por_bordes g (0,0) P R S]\n  linarith [g.area_invertir (0,0) A C, g.area_invertir (0,0) A B, g.area_invertir (0,0) A S,\n    g.area_invertir (0,0) A P, g.area_invertir (0,0) B C,\n    g.area_invertir (0,0) B P, g.area_invertir (0,0) B Q,\n    g.area_invertir (0,0) C D, g.area_invertir (0,0) C Q,\n    g.area_invertir (0,0) C R, g.area_invertir (0,0) D A,\n    g.area_invertir (0,0) D R, g.area_invertir (0,0) D S,\n    g.area_invertir (0,0) P Q, g.area_invertir (0,0) Q R,\n    g.area_invertir (0,0) R S, g.area_invertir (0,0) S P,\n    g.area_invertir (0,0) P R]\n\n-- Los cuatro cortes están dentro de los lados, con la misma fracción a/(a+b).\n-- Esta comprobación usa solo coordenadas afines y a,b positivos.\ntheorem puntos_sobre_los_lados (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :\n    ∃ t : ℝ, 0 < t ∧ t < 1 ∧\n      P a b = (1-t) • ((0,0) : Punto) + t • (a+b,0) ∧\n      Q a b = (1-t) • ((a+b,0) : Punto) + t • (a+b,a+b) ∧\n      R a b = (1-t) • ((a+b,a+b) : Punto) + t • (0,a+b) ∧\n      S a b = (1-t) • ((0,a+b) : Punto) + t • (0,0) := by\n  have hs : 0 < a+b := add_pos ha hb\n  refine ⟨a/(a+b), div_pos ha hs, (div_lt_one hs).mpr (by linarith), ?_⟩\n  repeat' constructor\n  all_goals apply Prod.ext <;> dsimp [P,Q,R,S]\n  all_goals field_simp [ne_of_gt hs]\n  all_goals ring\n\n-- Un giro lleva cada triángulo al siguiente.\ntheorem giro_de_las_piezas (a b : ℝ) :\n    giro (a+b) (0,0) = (a+b,0) ∧\n    giro (a+b) (a+b,0) = (a+b,a+b) ∧\n    giro (a+b) (a+b,a+b) = (0,a+b) ∧\n    giro (a+b) (0,a+b) = (0,0) ∧\n    giro (a+b) (P a b) = Q a b ∧ giro (a+b) (Q a b) = R a b ∧\n    giro (a+b) (R a b) = S a b ∧ giro (a+b) (S a b) = P a b := by\n  simp [giro, P, Q, R, S]\n\n-- Sus lados consecutivos son cuartos de vuelta; tienen la misma longitud.\ntheorem lados_del_centro (a b : ℝ) :\n    R a b - Q a b = giro90 (Q a b - P a b) ∧\n    S a b - R a b = giro90 (R a b - Q a b) ∧\n    P a b - S a b = giro90 (S a b - R a b) := by\n  simp [giro90, P, Q, R, S]\n\n-- El área del centro se obtiene de la REGLA EXPLÍCITA del área de un cuadrado.\n-- No se calcula la longitud de su lado a partir de sus coordenadas.\ntheorem area_central (g : ReglasAreas) (a b : ℝ) :\n    areaQ g (P a b) (Q a b) (R a b) (S a b) = g.longitud (S a b-P a b)^2 := by\n  have hR : R a b = P a b + (Q a b-P a b) + giro90 (Q a b-P a b) := by\n    simp [P, Q, R, giro90]\n  have hS : S a b = P a b + giro90 (Q a b-P a b) := by\n    simp [P, Q, S, giro90]\n  have hQ : Q a b = P a b + (Q a b-P a b) := by abel\n  have harea := g.area_cuadrado (P a b) (Q a b-P a b)\n  rw [← hR, ← hS, ← hQ] at harea\n  unfold areaQ\n  rw [harea, hS, add_sub_cancel_left, g.longitud_giro]\n\n-- El cuadrado exterior tiene lado a+b.\ntheorem area_exterior (g : ReglasAreas) (a b : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) :\n    areaQ g (0,0) (a+b,0) (a+b,a+b) (0,a+b) = (a+b)^2 := by\n  have h := g.area_cuadrado (0,0) (a+b,0)\n  simpa [areaQ, giro90, g.longitud_horizontal (a+b) (add_nonneg ha hb)] using h\n\n-- La primera pieza es un triángulo rectángulo; las otras tres son sus giros.\ntheorem areas_de_las_piezas (g : ReglasAreas) (a b : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) :\n    g.areaT (0,0) (P a b) (S a b) = a*b/2 ∧\n    g.areaT (a+b,0) (Q a b) (P a b) = a*b/2 ∧\n    g.areaT (a+b,a+b) (R a b) (Q a b) = a*b/2 ∧\n    g.areaT (0,a+b) (S a b) (R a b) = a*b/2 := by\n  have h0 := g.area_rectangulo_mitad a b ha hb\n  change g.areaT (0,0) (P a b) (S a b) = a*b/2 at h0\n  rcases giro_de_las_piezas a b with ⟨g0,g1,g2,g3,gP,gQ,gR,gS⟩\n  have h1 := g.area_giro (a+b) (0,0) (P a b) (S a b)\n  rw [g0,gP,gS,h0] at h1\n  have h2 := g.area_giro (a+b) (a+b,0) (Q a b) (P a b)\n  rw [g1,gQ,gP,h1] at h2\n  have h3 := g.area_giro (a+b) (a+b,a+b) (R a b) (Q a b)\n  rw [g2,gR,gQ,h2] at h3\n  exact ⟨h0,h1,h2,h3⟩\n\n-- LA IGUALDAD DE ÁREAS DE LA FIGURA, ahora deducida de las reglas generales.\ntheorem balance_de_areas (g : ReglasAreas) (a b : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) :\n    (a+b)^2 = 4*(a*b/2) + g.longitud (S a b-P a b)^2 := by\n  have h := cortar_cuadrilatero g (0,0) (a+b,0) (a+b,a+b) (0,a+b)\n    (P a b) (Q a b) (R a b) (S a b)\n    (by simp [alineados,P]) (by simp [alineados,Q])\n    (by simp [alineados,R]) (by simp [alineados,S])\n  rcases areas_de_las_piezas g a b ha hb with ⟨h0,h1,h2,h3⟩\n  rw [area_exterior g a b ha hb,h0,h1,h2,h3,area_central] at h\n  linarith\n\n-- c es la longitud primitiva de la hipotenusa PS.\n-- Hipótesis g: reglas elementales de área y de longitud, declaradas arriba.\ntheorem pitagoras (g : ReglasAreas) (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :\n    a^2 + b^2 = g.longitud (S a b-P a b)^2 := by\n  have harea := balance_de_areas g a b ha.le hb.le\n  nlinarith [harea]\n\n#check @pitagoras\n#print ReglasAreas\n#print axioms pitagoras\nend PitagorasPorAreas",
    "help": "La longitud es primitiva. ReglasAreas declara las premisas de área; el código deduce el balance de la figura. Busca «theorem pitagoras» al final. #check muestra la hipótesis g; #print axioms no enumera sus campos. Requiere Mathlib."
  },
  "tao": {
    "title": "Analysis I: el acompañante de Terence Tao en Lean",
    "subtitle": "teorth.github.io · requiere conexión",
    "url": "https://teorth.github.io/analysis/",
    "help": "Explora el índice y las secciones. Los ejercicios conservan sorry para que los complete el lector. Si la página no carga aquí, usa «Abrir en pestaña»."
  },
  "tao-exercise": {
    "title": "Analysis I · sección 2.3 · ejercicio 2.3.4",
    "subtitle": "teorth.github.io · requiere conexión",
    "url": "https://teorth.github.io/analysis/Analysis/Section_2_3/",
    "help": "El ejercicio 2.3.4 está al final de la sección. Busca Nat.sq_add_eq. Este capítulo desarrolla sus propios naturales; el código pertenece al proyecto Analysis I."
  },
  "par-types": {
    "title": "Definir EsPar e inspeccionar tipos",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\n#check Nat\n#check (7 : Nat)\n#check (fun n : Nat => n + 1)\n#check EsPar\n#check EsPar 4\n#check EsPar 3",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-statement": {
    "title": "Enunciado con una prueba pendiente",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\n-- Borrador deliberado: Lean avisa de la prueba pendiente.\nexample (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + n) := by\n  sorry",
    "help": "Este borrador contiene un sorry deliberado y no es una prueba completa. No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-lemma": {
    "title": "El lema doble_suma",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "theorem doble_suma (a b : Nat) :\n    2 * a + 2 * b = 2 * (a + b) := by\n  exact (Nat.mul_add 2 a b).symm",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-proof": {
    "title": "La suma de dos pares: prueba paso a paso",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\ntheorem doble_suma (a b : Nat) :\n    2 * a + 2 * b = 2 * (a + b) := by\n  exact (Nat.mul_add 2 a b).symm\n\nexample (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + n) := by\n  intro hm hn\n  rcases hm with ⟨a, ha⟩\n  rcases hn with ⟨b, hb⟩\n  refine ⟨a + b, ?_⟩\n  rw [ha, hb]\n  exact doble_suma a b",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-reuse": {
    "title": "Nombrar y reutilizar suma_de_pares",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\ntheorem doble_suma (a b : Nat) :\n    2 * a + 2 * b = 2 * (a + b) := by\n  exact (Nat.mul_add 2 a b).symm\n\ntheorem suma_de_pares (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + n) := by\n  intro hm hn\n  rcases hm with ⟨a, ha⟩\n  rcases hn with ⟨b, hb⟩\n  refine ⟨a + b, ?_⟩\n  rw [ha, hb]\n  exact doble_suma a b\n\nexample (m n : Nat)\n    (hm : EsPar m) (hn : EsPar n) :\n    EsPar (m + n) :=\n  suma_de_pares m n hm hn\n\n#print axioms suma_de_pares",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-term": {
    "title": "Un testigo y su justificación",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\nexample (m n a b : Nat)\n    (h : m + n = 2 * (a + b)) :\n    EsPar (m + n) :=\n  ⟨a + b, h⟩",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-library": {
    "title": "EsPar, Even y el teorema Even.add",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\n#check Even.add\n\n-- El enunciado, especializado a nuestros naturales.\nexample (m n : Nat) :\n    Even m → Even n → Even (m + n) :=\n  Even.add\n\nexample (m n : Nat)\n    (hm : Even m) (hn : Even n) :\n    Even (m + n) := by\n  exact Even.add hm hn\n\ndef EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\ntheorem esPar_iff_even (n : Nat) :\n    EsPar n ↔ Even n := by\n  exact even_iff_exists_two_mul.symm\n\nexample (m n : Nat) (hm : EsPar m) (hn : EsPar n) :\n    EsPar (m + n) := by\n  apply (esPar_iff_even (m + n)).mpr\n  exact Even.add ((esPar_iff_even m).mp hm) ((esPar_iff_even n).mp hn)",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-llm": {
    "title": "Completar suma_de_pares con ayuda de un LLM",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\ntheorem doble_suma (a b : Nat) :\n    2 * a + 2 * b = 2 * (a + b) := by\n  exact (Nat.mul_add 2 a b).symm\n\n-- Borrador deliberado para completar, manteniendo el enunciado.\ntheorem suma_de_pares (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + n) := by\n  sorry\n\n#print axioms suma_de_pares",
    "help": "Este borrador contiene un sorry deliberado y no es una prueba completa. No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-fidelity": {
    "title": "Dos enunciados distintos con pruebas completas",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\ntheorem doble_suma (a b : Nat) :\n    2 * a + 2 * b = 2 * (a + b) := by\n  exact (Nat.mul_add 2 a b).symm\n\ntheorem suma_de_pares (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + n) := by\n  intro hm hn\n  rcases hm with ⟨a, ha⟩\n  rcases hn with ⟨b, hb⟩\n  refine ⟨a + b, ?_⟩\n  rw [ha, hb]\n  exact doble_suma a b\n\n-- La afirmación pedida.\nexample (m n : Nat)\n    (hm : EsPar m) (hn : EsPar n) :\n    EsPar (m + n) :=\n  suma_de_pares m n hm hn\n\n-- Una afirmación diferente: no usa la hipótesis sobre n.\nexample (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + m) := by\n  intro hm _hn\n  exact suma_de_pares m m hm hm",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-argument": {
    "title": "La suma de pares: corregir el argumento",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def EsPar (n : Nat) : Prop :=\n  ∃ k : Nat, n = 2 * k\n\n-- El testigo a*b no funciona en general.\n-- Esta prueba usa a+b y no valida aquella cuenta.\nexample (m n : Nat) :\n    EsPar m → EsPar n → EsPar (m + n) := by\n  intro hm hn\n  rcases hm with ⟨a, ha⟩\n  rcases hn with ⟨b, hb⟩\n  refine ⟨a + b, ?_⟩\n  omega",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). No necesita Mathlib. «Restablecer ejemplo» descarta tus cambios. «Abrir en pestaña» carga el ejemplo inicial."
  },
  "par-search": {
    "title": "Encontrar Even.add con exact?",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\nexample (m n : Nat)\n    (hm : Even m) (hn : Even n) :\n    Even (m + n) := by\n  exact?\n\n-- Lean sugiere: exact Even.add hm hn\n-- Inspeccionamos el enunciado antes de usarlo.\n#check Even.add\n\n-- Reemplazamos la búsqueda por la aplicación explícita.\nexample (m n : Nat)\n    (hm : Even m) (hn : Even n) :\n    Even (m + n) := by\n  exact Even.add hm hn",
    "help": "Ejemplo comprobado en Lean Web con Lean 4.35.0 (16/11/2026). exact? sugiere una prueba; #check permite leer el enunciado. «Restablecer ejemplo» descarta tus cambios."
  },
  "inv-types": {
    "title": "Las propiedades del problema",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop :=\n  ∀ m, ∃ n, f n = m\n\ndef Inyectiva (f : Nat → Nat) : Prop :=\n  ∀ n m, f n = f m → n = m\n\ndef Biyectiva (f : Nat → Nat) : Prop :=\n  Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva (f : Nat → Nat) : Prop :=\n  ∀ n, f (f n) = n",
    "help": "Cuatro definiciones sobre Nat → Nat, sin Mathlib. Involutiva será la hipótesis del teorema; Biyectiva reúne Inyectiva y Sobreyectiva, las dos propiedades que demostraremos con lemas. Entre proposiciones, → significa implica y ∧ significa y. Ampliar y regresar conservan el editor."
  },
  "inv-statement": {
    "title": "Enunciar nuestro teorema",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\n\ndef Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\n\ndef Biyectiva (f : Nat → Nat) : Prop := Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\ntheorem involutiva_biyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Biyectiva f := by\n  sorry",
    "help": "Las cuatro definiciones sobre Nat van antes del teorema que las utiliza. El borrador con sorry deja la prueba pendiente y emite una advertencia. No requiere Mathlib. Ampliar, regresar y comparar conservan el editor."
  },
  "inv-lemma": {
    "title": "Inyectividad mediante tres reescrituras",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\ndef Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) : Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  rw [h]\n  rw [hf m]",
    "help": "La prueba está completa, sin sorry ni Mathlib. Recorre las cuatro tácticas de arriba abajo y observa en Infoview cómo cambia el objetivo; la última reescritura lo cierra. LemaInyectividadNatural conserva esta prueba en ejemplos_core.lean; el borrador anterior queda como complemento. Ampliar y regresar conservan el editor; Restablecer ejemplo recupera la prueba completa."
  },
  "inv-surjective": {
    "title": "Segundo lema: sobreyectividad",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro m\n  exact ⟨f m, hf m⟩",
    "help": "Solo Sobreyectiva e Involutiva y la prueba del segundo lema, sobre Nat y sin Mathlib. intro m fija el natural; exact ⟨f m, hf m⟩ da la preimagen y su justificación. La prueba completa de biyectividad queda en la lámina 6; el borrador con sorry, en A46 del archivo completo. Ampliar, regresar y navegar conservan este editor."
  },
  "inv-proof": {
    "title": "Dos lemas y un teorema: toda involución es biyectiva",
    "offlineFocus": "theorem involutiva_biyectiva",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\ndef Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\ndef Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\ndef Biyectiva (f : Nat → Nat) : Prop := Inyectiva f ∧ Sobreyectiva f\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) : Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  rw [h]\n  rw [hf m]\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) : Sobreyectiva f := by\n  intro m\n  exact ⟨f m, hf m⟩\n\ntheorem involutiva_biyectiva\n    (f : Nat → Nat) (hf : Involutiva f) : Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf",
    "help": "Las cuatro definiciones y los lemas anteriores son necesarios para comprobar el teorema sin Mathlib. La prueba de involutiva_biyectiva está al final: constructor separa los dos objetivos y cada exact reutiliza un lema con f y hf. Ampliar, regresar y navegar conservan el editor y su desplazamiento. La comparación con sorry queda en A47 del archivo completo."
  },
  "inv-term": {
    "title": "El tipo de una prueba general",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Inyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ x y, f x = f y → x = y\n\ndef Sobreyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ y, ∃ x, f x = y\n\ndef Biyectiva {α β : Type} (f : α → β) : Prop :=\n  Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x\n\ntheorem involutiva_inyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro x y h\n  rw [← hf x]\n  rw [h]\n  rw [hf y]\n\ntheorem involutiva_sobreyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro y\n  exact ⟨f y, hf y⟩\n\ntheorem involutiva_biyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\n#check involutiva_biyectiva\n#print axioms involutiva_biyectiva\n\nvariable {α : Type} (f : α → α) (hf : Involutiva f)\n#check hf\n#check involutiva_biyectiva f hf\n\n-- La prueba existencial de sobreyectividad también es un término.\nvariable (m : α)\n#check (⟨f m, hf m⟩ : ∃ n, f n = m)\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 (16/11/2026), sin Mathlib. El visor usa Stable Release; este código no importa Mathlib. Al ampliar, cerrar y volver se conserva el estado del editor."
  },
  "inv-reuse": {
    "title": "Reutilizar la prueba general para reflejar",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "structure Punto where\n  x : Nat\n  y : Nat\n\ndef reflejar (p : Punto) : Punto :=\n  ⟨p.y, p.x⟩\n\ndef Inyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ x y, f x = f y → x = y\n\ndef Sobreyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ y, ∃ x, f x = y\n\ndef Biyectiva {α β : Type} (f : α → β) : Prop :=\n  Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x\n\ntheorem involutiva_inyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro x y h\n  rw [← hf x]\n  rw [h]\n  rw [hf y]\n\ntheorem involutiva_sobreyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro y\n  exact ⟨f y, hf y⟩\n\ntheorem involutiva_biyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\ntheorem reflejar_involutiva : Involutiva reflejar := by\n  intro p\n  rfl\n\nexample : Biyectiva reflejar :=\n  involutiva_biyectiva reflejar reflejar_involutiva\n\n#check involutiva_biyectiva reflejar reflejar_involutiva\n-- El tipo de esta prueba es Biyectiva reflejar.\n\n#print axioms reflejar_involutiva\n#print axioms involutiva_biyectiva\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 (16/11/2026), sin Mathlib. El visor usa Stable Release; este código no importa Mathlib. Al ampliar, cerrar y volver se conserva el estado del editor."
  },
  "inv-library": {
    "title": "Nuestra definición y Function.Involutive.bijective",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef Inyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ x y, f x = f y → x = y\n\ndef Sobreyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ y, ∃ x, f x = y\n\ndef Biyectiva {α β : Type} (f : α → β) : Prop :=\n  Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x\n\n#check Function.Involutive\n#check Function.Involutive.bijective\n\nexample {α : Type} (f : α → α)\n    (hf : Function.Involutive f) :\n    Function.Bijective f := by\n  exact Function.Involutive.bijective hf\n\n-- Las cuatro propiedades coinciden con las de la biblioteca.\nexample {α β : Type} (f : α → β) :\n    Inyectiva f ↔ Function.Injective f := by rfl\nexample {α β : Type} (f : α → β) :\n    Sobreyectiva f ↔ Function.Surjective f := by rfl\nexample {α β : Type} (f : α → β) :\n    Biyectiva f ↔ Function.Bijective f := by rfl\nexample {α : Type} (f : α → α) :\n    Involutiva f ↔ Function.Involutive f := by rfl\n\n-- El resultado de Mathlib sirve también para nuestras definiciones.\nexample {α : Type} (f : α → α) (hf : Involutiva f) :\n    Biyectiva f :=\n  Function.Involutive.bijective hf\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 y la Mathlib del proyecto Stable Release (16/11/2026). Mueve el cursor para leer tipos y objetivos. Al cerrar se conserva el estado; «Restablecer ejemplo» descarta tus cambios."
  },
  "inv-library-short": {
    "title": "La prueba breve con Mathlib",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\nexample {α : Type} (f : α → α)\n    (hf : Function.Involutive f) :\n    Function.Bijective f := by\n  exact Function.Involutive.bijective hf\n\n#check Function.Involutive.bijective",
    "help": "import Mathlib incorpora la biblioteca. El teorema Function.Involutive.bijective hf aporta la prueba; exact la entrega al objetivo. Al alternar pestañas, ampliar o regresar se conserva el editor."
  },
  "inv-search": {
    "title": "Buscar el teorema de biyectividad con exact?",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\nexample {α : Type} (f : α → α)\n    (hf : Function.Involutive f) :\n    Function.Bijective f := by\n  exact?\n\n#check Function.Involutive.bijective\n",
    "help": "Sitúa el cursor en exact? para leer la sugerencia en Infoview. Sustitúyelo por exact Function.Involutive.bijective hf y consulta #check. Stable Release. Al alternar con la documentación, ampliar o volver se conservan el código y el cursor."
  },
  "inv-llm": {
    "title": "Completar involutiva_biyectiva con ayuda de un LLM",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x\ntheorem involutiva_biyectiva {α : Type}\n    (f : α → α) (hf : Involutiva f) :\n    Function.Bijective f := by\n  sorry",
    "help": "Borrador con sorry deliberado: no es una prueba completa. Completa la prueba conservando el enunciado. Ampliar y regresar conservan el editor. Los axiomas se explican en las notas."
  },
  "inv-fidelity": {
    "title": "Inyectividad no es toda la conclusión pedida",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x\n\nlemma involutiva_inyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Function.Injective f := by\n  intro x y h\n  rw [← hf x]\n  rw [h]\n  rw [hf y]\n\nlemma involutiva_sobreyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Function.Surjective f := by\n  intro y\n  exact ⟨f y, hf y⟩\n\ntheorem involutiva_biyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Function.Bijective f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n-- Lo que pedimos: inyectividad Y sobreyectividad.\nexample {α : Type} (f : α → α) :\n    Involutiva f → Function.Bijective f :=\n  involutiva_biyectiva f\n\n-- Una conclusión más débil: solo inyectividad.\nexample {α : Type} (f : α → α) :\n    Involutiva f → Function.Injective f :=\n  involutiva_inyectiva f\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 y la Mathlib del proyecto Stable Release (16/11/2026). Mueve el cursor para leer tipos y objetivos. Al cerrar se conserva el estado; «Restablecer ejemplo» descarta tus cambios."
  },
  "inv-argument": {
    "title": "Una prueba correcta con un testigo diferente",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef Involutiva (f : ℝ → ℝ) : Prop :=\n  ∀ x, f (f x) = x\n\nlemma involutiva_inyectiva\n    (f : ℝ → ℝ) (hf : Involutiva f) :\n    Function.Injective f := by\n  intro x y h\n  rw [← hf x]\n  rw [h]\n  rw [hf y]\n\nlemma involutiva_sobreyectiva\n    (f : ℝ → ℝ) (hf : Involutiva f) :\n    Function.Surjective f := by\n  intro y\n  exact ⟨f y, hf y⟩\n\ntheorem involutiva_biyectiva\n    (f : ℝ → ℝ) (hf : Involutiva f) :\n    Function.Bijective f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n-- Tomar x = y como preimagen exigiría f y = y, que no se sigue de ser involución.\nexample : Involutiva (fun x : ℝ => -x) := by\n  intro x\n  exact neg_neg x\n\nexample : (fun x : ℝ => -x) 1 ≠ 1 := by\n  norm_num\n\n-- El testigo correcto es f y.\nexample (f : ℝ → ℝ) (hf : Involutiva f) (y : ℝ) :\n    ∃ x, f x = y :=\n  ⟨f y, hf y⟩\n\n-- El teorema es verdadero; esto no valida el testigo incorrecto x = y.\nexample (f : ℝ → ℝ) (hf : Involutiva f) :\n    Function.Bijective f :=\n  involutiva_biyectiva f hf\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 y la Mathlib del proyecto Stable Release (16/11/2026). Mueve el cursor para leer tipos y objetivos. Al cerrar se conserva el estado; «Restablecer ejemplo» descarta tus cambios."
  },
  "inv-examples": {
    "title": "Una involución y un contraejemplo",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef Involutiva (f : ℝ → ℝ) : Prop :=\n  ∀ x, f (f x) = x\n\nexample :\n    Involutiva (fun x : ℝ => -x) := by\n  intro x\n  exact neg_neg x\n\nexample :\n    ¬ Involutiva (fun x : ℝ => 2 * x) := by\n  intro hf\n  have h := hf 1\n  norm_num at h\n\n-- Ambas consultas devuelven Prop; no deciden si la propiedad se cumple.\n#check Involutiva (fun x : ℝ => -x)\n#check Involutiva (fun x : ℝ => 2 * x)\n",
    "help": "Dos pruebas completas: la doble negación es involutiva; duplicar no lo es, pues en 1 exigiría 4 = 1. Comprobado en Lean Web con Lean 4.35.0 y la Mathlib de Stable Release (16/11/2026). Al cerrar se conserva el editor; «Restablecer ejemplo» descarta tus cambios."
  },
  "lean-screen": {
    "title": "Cómo se ve Lean: editor e Infoview",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "#eval 2 + 3\n",
    "help": "A la izquierda escribimos el código; Infoview, a la derecha, muestra la respuesta. Sitúa el cursor en #eval 2 + 3 para ver 5. Durante una prueba muestra también hipótesis y objetivos. Ampliar y regresar conservan el mismo editor."
  },
  "def-nat": {
    "title": "def: la función del problema guía",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def tres : Nat := 3\n\ndef intercambiar : Nat → Nat :=\n  fun n =>\n    if n % 2 = 0 then n + 1 else n - 1\n#eval intercambiar tres\n\ndef Sobreyectiva (f : Nat → Nat) : Prop :=\n  ∀ m, ∃ n, f n = m\n#check Sobreyectiva intercambiar",
    "help": "def da nombre a una expresión del tipo indicado. intercambiar es la función del problema guía, que intercambia cada par con el impar siguiente. Las evaluaciones muestran 3 → 2 → 3. #check Sobreyectiva intercambiar informa Prop, sin demostrar esa propiedad. Evaluar casos tampoco demuestra la involutividad general. Ampliar y regresar conservan el editor."
  },
  "inv-basics": {
    "title": "Cómo se ve Lean: tipos y expresiones",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "#check 2\n#eval 2 + 3\n\nvariable (n : Nat)\nvariable (f : Nat → Nat)\n#check f\n#check f n\n\n#check (2 + 3 = 5)",
    "help": "Editor: escribimos código. Infoview: leemos tipos, resultados y errores. #check consulta un tipo; #eval calcula un valor. variable declara n y f arbitrarios; f n escribe f(n). Consultar el tipo de 2 + 3 = 5 no demuestra esa igualdad. Sin Mathlib. Ampliar y regresar conservan el editor."
  },
  "inv-sorry": {
    "title": "Prueba completa y lemas con sorry",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\n\ndef Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\n\ndef Biyectiva (f : Nat → Nat) : Prop := Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\nnamespace Completa\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  rw [h]\n  rw [hf m]\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro m\n  exact ⟨f m, hf m⟩\n\ntheorem involutiva_biyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\n#print axioms involutiva_biyectiva\nend Completa\n\n-- Borrador deliberado: el teorema hereda los huecos de ambos lemas.\nnamespace Borrador\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  sorry\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro m\n  sorry\n\ntheorem involutiva_biyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\n#check involutiva_biyectiva\n#print axioms involutiva_inyectiva\n#print axioms involutiva_sobreyectiva\n#print axioms involutiva_biyectiva\nend Borrador\n",
    "help": "Completa contiene las pruebas de ambos lemas. Borrador deja dos sorry deliberados; el teorema hereda sorryAx. Comparar las salidas de #print axioms. Al cerrar se conserva el estado."
  },
  "inv-lemma-draft": {
    "title": "Inyectividad: borrador con sorry",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  sorry\n\n#print axioms involutiva_inyectiva\n",
    "help": "Borrador con sorry: la declaración está disponible, pero la prueba sigue incompleta. #print axioms muestra sorryAx. El editor conserva su estado al comparar, ampliar y volver."
  },
  "inv-surjective-draft": {
    "title": "Sobreyectividad: borrador con sorry",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro m\n  sorry\n\n#print axioms involutiva_sobreyectiva\n",
    "help": "Borrador con sorry: la declaración está disponible, pero la prueba sigue incompleta. #print axioms muestra sorryAx. El editor conserva su estado al comparar, ampliar y volver."
  },
  "inv-theorem-draft": {
    "title": "Biyectividad: el teorema hereda los huecos",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\n\ndef Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\n\ndef Biyectiva (f : Nat → Nat) : Prop := Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  sorry\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro m\n  sorry\n\ntheorem involutiva_biyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\n#print axioms involutiva_biyectiva\n",
    "help": "Borrador con sorry: la declaración está disponible, pero la prueba sigue incompleta. #print axioms muestra sorryAx. El editor conserva su estado al comparar, ampliar y volver."
  },
  "inv-proof-nat": {
    "title": "Toda involución en Nat es biyectiva: prueba completa",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Sobreyectiva (f : Nat → Nat) : Prop := ∀ m, ∃ n, f n = m\n\ndef Inyectiva (f : Nat → Nat) : Prop := ∀ n m, f n = f m → n = m\n\ndef Biyectiva (f : Nat → Nat) : Prop := Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva (f : Nat → Nat) : Prop := ∀ n, f (f n) = n\n\ntheorem involutiva_inyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro n m h\n  rw [← hf n]\n  rw [h]\n  rw [hf m]\n\ntheorem involutiva_sobreyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro m\n  exact ⟨f m, hf m⟩\n\ntheorem involutiva_biyectiva\n    (f : Nat → Nat) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\n#check involutiva_biyectiva\n#print axioms involutiva_biyectiva\n",
    "help": "Versión sobre Nat con nuestras cuatro definiciones. Los dos lemas se declaran con theorem y se reúnen mediante constructor y exact. La prueba completa no utiliza sorry. El editor conserva su estado al comparar y volver."
  },
  "inv-own-type": {
    "title": "Crear el tipo Punto y reflejar sus coordenadas",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "structure Punto where\n  x : Nat\n  y : Nat\n\ndef reflejar : Punto → Punto := fun p => ⟨p.y, p.x⟩\n\n#eval (reflejar ⟨2, 5⟩).x",
    "help": "Define el tipo Punto y la función reflejar, sin importar Mathlib. #eval calcula la primera coordenada del punto reflejado. Las consultas adicionales quedan en las notas y en TipoPropioPunto de ejemplos_core.lean. Al ampliar, cerrar y volver se conserva el estado del editor."
  },
  "inv-general-types": {
    "title": "Definiciones y teorema para tipos arbitrarios",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Inyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ x y, f x = f y → x = y\n\ndef Sobreyectiva {α β : Type} (f : α → β) : Prop :=\n  ∀ y, ∃ x, f x = y\n\ndef Biyectiva {α β : Type} (f : α → β) : Prop :=\n  Inyectiva f ∧ Sobreyectiva f\n\ndef Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x\n\ntheorem involutiva_inyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Inyectiva f := by\n  intro x y h\n  rw [← hf x]\n  rw [h]\n  rw [hf y]\n\ntheorem involutiva_sobreyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Sobreyectiva f := by\n  intro y\n  exact ⟨f y, hf y⟩\n\ntheorem involutiva_biyectiva\n    {α : Type} (f : α → α) (hf : Involutiva f) :\n    Biyectiva f := by\n  constructor\n  · exact involutiva_inyectiva f hf\n  · exact involutiva_sobreyectiva f hf\n\n#check @Inyectiva\n#check @Sobreyectiva\n#check @Biyectiva\n#check @Involutiva\n#check involutiva_biyectiva\n#print axioms involutiva_biyectiva\n\n-- Consultar una propiedad no equivale a demostrarla.\nvariable (f : Nat → Bool)\n#check Inyectiva f\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 (16/11/2026), sin Mathlib. El visor usa Stable Release; este código no importa Mathlib. Al ampliar, cerrar y volver se conserva el estado del editor."
  },
  "inv-term-real": {
    "title": "Una preimagen y la prueba de que funciona",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\ndef Involutiva (f : ℝ → ℝ) : Prop :=\n  ∀ x, f (f x) = x\n-- Con una táctica: exact entrega el término de prueba.\nexample (f : ℝ → ℝ)\n    (hf : Involutiva f) (y : ℝ) :\n    ∃ x, f x = y := by\n  exact ⟨f y, hf y⟩\n\n-- Con el término directamente.\nexample (f : ℝ → ℝ)\n    (hf : Involutiva f) (y : ℝ) :\n    ∃ x, f x = y :=\n  ⟨f y, hf y⟩\n\nsection\nvariable (f : ℝ → ℝ) (hf : Involutiva f) (y : ℝ)\n#check f y\n#check hf\n#check hf y\n#check (⟨f y, hf y⟩ : ∃ x, f x = y)\nend\n",
    "help": "Código comprobado en Lean Web con Lean 4.35.0 y la Mathlib del proyecto Stable Release (16/11/2026). Mueve el cursor para leer tipos y objetivos. Al cerrar se conserva el estado; «Restablecer ejemplo» descarta tus cambios."
  },
  "mathlib-docs": {
    "title": "Documentación de Mathlib: buscar un teorema",
    "subtitle": "leanprover-community.github.io/mathlib4_docs · requiere conexión",
    "url": "https://leanprover-community.github.io/mathlib4_docs/",
    "help": "En el buscador superior escribe Involutive. Abre Function.Involutive.bijective y revisa sus hipótesis y conclusión. Si aparecen muchos resultados, afina con Involutive.bijective. Alternar con Lean, ampliar y regresar conserva la página y la búsqueda. La flecha abre el catálogo en otra pestaña."
  },
  "fermat-statement": {
    "title": "Revisión: Fermat con positividad",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "initialInfoview": "messages",
    "code": "def Fermat : Prop :=\n  ∀ a b c : Nat, 0 < a → 0 < b → 0 < c → a^3 + b^3 ≠ c^3\n\ntheorem fermat_falso : ¬ Fermat := by\n  intro h\n  exact h 0 0 0 (by decide)",
    "help": "La positividad excluye el contraejemplo original. Las mismas tácticas están activas, sin sorry: Lean rechaza el intento de refutación porque requeriría probar 0 < 0. El error es deliberado y no demuestra Fermat. Infoview abre sus mensajes automáticamente al cargar este ejemplo. Alternar, ampliar y regresar conserva el editor y el estado del panel."
  },
  "inv-argument-compare": {
    "title": "Comparar el intento original y la prueba corregida",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\nvariable (f : ℝ → ℝ)\n\n-- Intento original: elegir y deja f y = y pendiente.\nexample (hf : Function.Involutive f) : Function.Surjective f := by\n  intro y\n  refine ⟨y, ?_⟩\n\n-- Prueba corregida: elegir f y usa la involutividad.\nexample (hf : Function.Involutive f) : Function.Surjective f := by\n  intro y\n  exact ⟨f y, hf y⟩\n",
    "help": "Los dos example tienen la misma hipótesis y conclusión. El primero elige y y deja el objetivo f y = y sin resolver: el diagnóstico unsolved goals es intencional. El segundo elige f y y lo justifica con hf y. Una prueba corregida no valida el paso original. Alternar, ampliar y regresar conserva las ediciones; la flecha abre el código inicial en otra pestaña."
  },
  "inv-general-defs": {
    "title": "Generalizar la involutividad",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Involutiva {α : Type} (f : α → α) : Prop :=\n  ∀ x, f (f x) = x",
    "help": "Una definición para Nat, Punto y otros tipos, sin importar Mathlib. Las llaves permiten inferir el tipo a partir de f. Las otras propiedades están en el respaldo de generalización. Ampliar y regresar conservan el estado del editor."
  },
  "inv-point-mathlib": {
    "title": "Aplicar Mathlib a la función reflejar",
    "subtitle": "Lean local 4.36.0 · Mathlib fijada",
    "code": "import Mathlib\n\nstructure Punto where\n  x : Nat\n  y : Nat\ndef reflejar : Punto → Punto := fun p => ⟨p.y, p.x⟩\n\ntheorem reflejar_biyectiva : Function.Bijective reflejar := by\n  apply Function.Involutive.bijective\n  intro p\n  rfl",
    "help": "import Mathlib carga la biblioteca. apply Function.Involutive.bijective reduce la biyectividad de reflejar a su involutividad; intro p fija un punto y rfl comprueba que dos intercambios lo devuelven. Ampliar, regresar y sorry conservan el editor."
  },
  "fermat-prompt": {
    "title": "Original: un enunciado falso y su refutación",
    "subtitle": "Lean local 4.36.0 · sin importar Mathlib",
    "code": "def Fermat : Prop :=\n  ∀ a b c : Nat, a^3 + b^3 ≠ c^3\n\ntheorem fermat_falso : ¬ Fermat := by\n  intro h\n  exact h 0 0 0 (by decide)",
    "help": "Fermat está bien formada, pero es falsa: admite a=b=c=0 en el caso cúbico. El theorem demuestra su negación. Sin Mathlib ni sorry. Al alternar, ampliar o regresar se conserva el editor."
  }
};
