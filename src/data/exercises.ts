export type Exercise = {
  id: string;
  topicId: string;
  grade: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export const exercises: Exercise[] = [
  {
    id: 'fractions-1', topicId: 'fractions', grade: 5, question: 'Обчисли: $\\frac{2}{7} + \\frac{3}{7}$.',
    options: ['$\\frac{5}{7}$', '$\\frac{5}{14}$', '$\\frac{6}{7}$', '$\\frac{1}{7}$'], correctAnswer: '$\\frac{5}{7}$',
    explanation: 'Знаменники однакові, тому додаємо чисельники: $2 + 3 = 5$, а знаменник $7$ залишаємо.',
  },
  {
    id: 'fractions-2', topicId: 'fractions', grade: 5, question: 'Який дріб дорівнює $\\frac{6}{8}$ після скорочення?',
    options: ['$\\frac{3}{4}$', '$\\frac{2}{3}$', '$\\frac{4}{5}$', '$\\frac{6}{4}$'], correctAnswer: '$\\frac{3}{4}$',
    explanation: 'Поділимо чисельник і знаменник на їхній спільний дільник $2$: $\\frac{6}{8} = \\frac{3}{4}$.',
  },
  {
    id: 'fractions-3', topicId: 'fractions', grade: 5, question: 'Який дріб більший: $\\frac{3}{5}$ чи $\\frac{4}{5}$?',
    options: ['$\\frac{4}{5}$', '$\\frac{3}{5}$', 'Вони рівні', 'Неможливо порівняти'], correctAnswer: '$\\frac{4}{5}$',
    explanation: 'За однакових знаменників більший той дріб, у якого більший чисельник. Оскільки $4 > 3$, то $\\frac{4}{5} > \\frac{3}{5}$.',
  },
  {
    id: 'decimals-1', topicId: 'decimals', grade: 5, question: 'Обчисли: $1{,}2 + 0{,}35$.',
    options: ['1,55', '1,37', '0,47', '1,25'], correctAnswer: '1,55',
    explanation: 'Запишемо $1{,}2$ як $1{,}20$ і додамо числа з комами одна під одною: $1{,}20 + 0{,}35 = 1{,}55$.',
  },
  {
    id: 'decimals-2', topicId: 'decimals', grade: 5, question: 'Обчисли: $3{,}6 - 1{,}25$.',
    options: ['2,35', '2,45', '1,35', '2,25'], correctAnswer: '2,35',
    explanation: '$3{,}6 = 3{,}60$, тому $3{,}60 - 1{,}25 = 2{,}35$.',
  },
  {
    id: 'decimals-3', topicId: 'decimals', grade: 5, question: 'Який запис дорівнює $0{,}4$ у сотих?',
    options: ['0,40', '0,04', '0,4000', '4,00'], correctAnswer: '0,40',
    explanation: 'У числі $0{,}4$ є чотири десятих, тобто сорок сотих: $0{,}4 = 0{,}40$.',
  },
  {
    id: 'percentages-1', topicId: 'percentages', grade: 6, question: 'Скільки становить $15\\%$ від $200$?',
    options: ['30', '15', '20', '35'], correctAnswer: '30',
    explanation: '$15\\% = 0{,}15$, тому $200 \\cdot 0{,}15 = 30$.',
  },
  {
    id: 'percentages-2', topicId: 'percentages', grade: 6, question: 'Який дріб відповідає $25\\%$?',
    options: ['$\\frac{1}{4}$', '$\\frac{1}{5}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$'], correctAnswer: '$\\frac{1}{4}$',
    explanation: '$25\\% = \\frac{25}{100}$. Скоротивши дріб на $25$, отримуємо $\\frac{1}{4}$.',
  },
  {
    id: 'percentages-3', topicId: 'percentages', grade: 6, question: 'Ціну $80$ грн збільшили на $10\\%$. Яка стала ціна?',
    options: ['88 грн', '90 грн', '81 грн', '72 грн'], correctAnswer: '88 грн',
    explanation: '$10\\%$ від $80$ — це $8$ грн. Додаємо надбавку: $80 + 8 = 88$ грн.',
  },
  {
    id: 'proportions-1', topicId: 'proportions', grade: 6, question: 'Знайди $x$: $\\frac{x}{3} = \\frac{4}{6}$.',
    options: ['2', '3', '4', '8'], correctAnswer: '2',
    explanation: '$\\frac{4}{6} = \\frac{2}{3}$, отже $\\frac{x}{3} = \\frac{2}{3}$ і $x = 2$.',
  },
  {
    id: 'proportions-2', topicId: 'proportions', grade: 6, question: 'Знайди $x$: $\\frac{2}{5} = \\frac{x}{20}$.',
    options: ['8', '5', '10', '4'], correctAnswer: '8',
    explanation: 'За основною властивістю пропорції $2 \\cdot 20 = 5x$. Тоді $40 = 5x$, отже $x = 8$.',
  },
  {
    id: 'proportions-3', topicId: 'proportions', grade: 6, question: 'Знайди $x$, якщо $3:4 = 6:x$.',
    options: ['8', '7', '12', '4'], correctAnswer: '8',
    explanation: 'Запишемо пропорцію $\\frac{3}{4} = \\frac{6}{x}$. Перемноживши навхрест, маємо $3x = 24$, тому $x = 8$.',
  },
  {
    id: 'linear-equations-1', topicId: 'linear-equations', grade: 7, question: 'Розв’яжи рівняння: $2x + 6 = 14$.',
    options: ['4', '10', '5', '3'], correctAnswer: '4',
    explanation: 'Віднімемо $6$ з обох частин: $2x = 8$. Поділимо на $2$: $x = 4$.',
  },
  {
    id: 'linear-equations-2', topicId: 'linear-equations', grade: 7, question: 'Розв’яжи рівняння: $5x - 3 = 12$.',
    options: ['3', '5', '2', '15'], correctAnswer: '3',
    explanation: 'Додамо $3$ до обох частин: $5x = 15$. Поділимо на $5$: $x = 3$.',
  },
  {
    id: 'linear-equations-3', topicId: 'linear-equations', grade: 7, question: 'Розв’яжи рівняння: $3(x + 2) = 21$.',
    options: ['5', '7', '9', '3'], correctAnswer: '5',
    explanation: 'Поділимо обидві частини на $3$: $x + 2 = 7$. Віднімемо $2$: $x = 5$.',
  },
  {
    id: 'powers-1', topicId: 'powers', grade: 7, question: 'Чому дорівнює $2^3$?',
    options: ['8', '6', '9', '5'], correctAnswer: '8',
    explanation: '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$.',
  },
  {
    id: 'powers-2', topicId: 'powers', grade: 7, question: 'Спрости вираз: $3^2 \\cdot 3^4$.',
    options: ['$3^6$', '$9^6$', '$3^8$', '$3^2$'], correctAnswer: '$3^6$',
    explanation: 'Під час множення степенів з однаковою основою показники додаються: $3^2 \\cdot 3^4 = 3^{2+4} = 3^6$.',
  },
  {
    id: 'powers-3', topicId: 'powers', grade: 7, question: 'Чому дорівнює $10^0$?',
    options: ['1', '0', '10', '100'], correctAnswer: '1',
    explanation: 'Будь-яке ненульове число в нульовому степені дорівнює $1$, тому $10^0 = 1$.',
  },
  {
    id: 'pythagorean-theorem-1', topicId: 'pythagorean-theorem', grade: 8, question: 'Катети прямокутного трикутника дорівнюють $3$ і $4$. Знайди гіпотенузу.',
    options: ['5', '6', '7', '4'], correctAnswer: '5',
    explanation: 'За теоремою Піфагора $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, отже $c = 5$.',
  },
  {
    id: 'pythagorean-theorem-2', topicId: 'pythagorean-theorem', grade: 8, question: 'Катети дорівнюють $5$ і $12$. Яка довжина гіпотенузи?',
    options: ['13', '17', '12', '10'], correctAnswer: '13',
    explanation: '$c^2 = 5^2 + 12^2 = 25 + 144 = 169$, тому $c = \\sqrt{169} = 13$.',
  },
  {
    id: 'pythagorean-theorem-3', topicId: 'pythagorean-theorem', grade: 8, question: 'Гіпотенуза дорівнює $10$, один катет — $6$. Знайди другий катет.',
    options: ['8', '4', '6', '16'], correctAnswer: '8',
    explanation: 'За теоремою Піфагора другий катет $b = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$.',
  },
  {
    id: 'functions-1', topicId: 'functions', grade: 8, question: 'Для функції $y = 2x + 1$ знайди $y$, якщо $x = 3$.',
    options: ['7', '6', '5', '8'], correctAnswer: '7',
    explanation: 'Підставимо $x = 3$: $y = 2 \\cdot 3 + 1 = 7$.',
  },
  {
    id: 'functions-2', topicId: 'functions', grade: 8, question: 'Для функції $y = -x + 4$ знайди $y$, якщо $x = 2$.',
    options: ['2', '6', '-2', '4'], correctAnswer: '2',
    explanation: 'Підставимо $x = 2$: $y = -2 + 4 = 2$.',
  },
  {
    id: 'functions-3', topicId: 'functions', grade: 8, question: 'Яка точка лежить на графіку функції $y = 3x$?',
    options: ['(2; 6)', '(2; 5)', '(3; 6)', '(1; 2)'], correctAnswer: '(2; 6)',
    explanation: 'Для точки $(2; 6)$ маємо $3x = 3 \\cdot 2 = 6$, що дорівнює $y$.',
  },
  {
    id: 'quadratic-equations-1', topicId: 'quadratic-equations', grade: 9, question: 'Знайди корені рівняння $x^2 - 5x + 6 = 0$.',
    options: ['2 і 3', '1 і 6', '-2 і -3', '2 і 5'], correctAnswer: '2 і 3',
    explanation: 'Розкладемо на множники: $x^2 - 5x + 6 = (x - 2)(x - 3)$. Тому $x = 2$ або $x = 3$.',
  },
  {
    id: 'quadratic-equations-2', topicId: 'quadratic-equations', grade: 9, question: 'Знайди дискримінант рівняння $x^2 + 3x + 2 = 0$.',
    options: ['1', '9', '17', '0'], correctAnswer: '1',
    explanation: 'Тут $a = 1$, $b = 3$, $c = 2$. Тоді $D = b^2 - 4ac = 9 - 8 = 1$.',
  },
  {
    id: 'quadratic-equations-3', topicId: 'quadratic-equations', grade: 9, question: 'Розв’яжи рівняння $x^2 = 49$.',
    options: ['$x = -7$ або $x = 7$', '$x = 7$', '$x = -49$ або $x = 49$', '$x = 0$'], correctAnswer: '$x = -7$ або $x = 7$',
    explanation: 'І $7^2$, і $(-7)^2$ дорівнюють $49$, тому рівняння має два корені: $x = -7$ та $x = 7$.',
  },
  {
    id: 'similar-triangles-1', topicId: 'similar-triangles', grade: 9, question: 'Коефіцієнт подібності дорівнює $2$. Сторона меншого трикутника — $3$ см. Яка відповідна сторона більшого?',
    options: ['6 см', '5 см', '1,5 см', '9 см'], correctAnswer: '6 см',
    explanation: 'Відповідні сторони збільшуються у $2$ рази: $3 \\cdot 2 = 6$ см.',
  },
  {
    id: 'similar-triangles-2', topicId: 'similar-triangles', grade: 9, question: 'Відповідні сторони подібних трикутників дорівнюють $4$ см і $6$ см. Який коефіцієнт подібності від меншого до більшого?',
    options: ['1,5', '2', '0,5', '10'], correctAnswer: '1,5',
    explanation: 'Коефіцієнт подібності — це відношення відповідних сторін: $k = \\frac{6}{4} = 1{,}5$.',
  },
  {
    id: 'similar-triangles-3', topicId: 'similar-triangles', grade: 9, question: 'У трикутнику два кути дорівнюють $50^\\circ$ і $60^\\circ$. Чому дорівнює третій кут?',
    options: ['70°', '60°', '80°', '50°'], correctAnswer: '70°',
    explanation: 'Сума кутів трикутника дорівнює $180^\\circ$: $180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$.',
  },
  { id: 'trigonometry-1', topicId: 'trigonometry', grade: 10, question: 'Чому дорівнює $\\sin 30^\\circ$?', options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '1', '0'], correctAnswer: '$\\frac{1}{2}$', explanation: '$\\sin 30^\\circ = \\frac{1}{2}$. Для кута $30^\\circ$ ордината точки одиничного кола дорівнює $\\frac{1}{2}$. ' },
  { id: 'trigonometry-2', topicId: 'trigonometry', grade: 10, question: 'Обчисли $\\cos 60^\\circ$.', options: ['0', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '1'], correctAnswer: '$\\frac{1}{2}$', explanation: '$\\cos 60^\\circ = \\frac{1}{2}$. ' },
  { id: 'trigonometry-3', topicId: 'trigonometry', grade: 10, question: 'Якщо $\\sin x=\\frac{3}{5}$ і $x$ гострий, знайди $\\cos x$.', options: ['$\\frac{4}{5}$', '$\\frac{3}{5}$', '$\\frac{5}{4}$', '$\\frac{2}{5}$'], correctAnswer: '$\\frac{4}{5}$', explanation: 'З тотожності $\\sin^2x+\\cos^2x=1$: $\\cos x=\\sqrt{1-\\frac{9}{25}}=\\frac{4}{5}$, бо кут гострий.' },
  { id: 'trigonometry-4', topicId: 'trigonometry', grade: 10, question: 'Обчисли $\\tan 45^\\circ$.', options: ['0', '1', '$\\sqrt{3}$', 'Не визначено'], correctAnswer: '1', explanation: '$\\tan 45^\\circ=\\frac{\\sin45^\\circ}{\\cos45^\\circ}=1$. ' },
  { id: 'trigonometry-5', topicId: 'trigonometry', grade: 10, question: 'Знайди значення $\\sin^2x+\\cos^2x$.', options: ['1', '0', '$\\sin x$', '2'], correctAnswer: '1', explanation: 'За основною тригонометричною тотожністю $\\sin^2x+\\cos^2x=1$. ' },
  { id: 'logarithms-1', topicId: 'logarithms', grade: 10, question: 'Обчисли $\\log_2 8$.', options: ['3', '4', '2', '8'], correctAnswer: '3', explanation: '$2^3=8$, отже $\\log_2 8=3$. ' },
  { id: 'logarithms-2', topicId: 'logarithms', grade: 10, question: 'Обчисли $\\log_{10}1000$.', options: ['2', '3', '10', '100'], correctAnswer: '3', explanation: '$10^3=1000$, тому логарифм дорівнює $3$. ' },
  { id: 'logarithms-3', topicId: 'logarithms', grade: 10, question: 'Спрости $\\log_3 9+\\log_3 3$.', options: ['3', '4', '2', '6'], correctAnswer: '3', explanation: '$\\log_3 9=2$ і $\\log_3 3=1$, тому сума дорівнює $3$. ' },
  { id: 'logarithms-4', topicId: 'logarithms', grade: 10, question: 'Знайди $x$, якщо $\\log_5 x=2$.', options: ['10', '25', '7', '$\\frac{1}{25}$'], correctAnswer: '25', explanation: 'З означення логарифма $x=5^2=25$. ' },
  { id: 'logarithms-5', topicId: 'logarithms', grade: 10, question: 'Обчисли $\\log_4 1$.', options: ['0', '1', '4', 'Не визначено'], correctAnswer: '0', explanation: '$4^0=1$, отже $\\log_4 1=0$. ' },
  { id: 'derivative-1', topicId: 'derivative', grade: 10, question: 'Знайди похідну $f(x)=x^3$.', options: ['$3x^2$', '$x^2$', '$3x$', '$x^4$'], correctAnswer: '$3x^2$', explanation: 'За правилом степеня $(x^n)\'=nx^{n-1}$, тому $(x^3)\'=3x^2$. ' },
  { id: 'derivative-2', topicId: 'derivative', grade: 10, question: 'Знайди похідну $f(x)=5x+2$.', options: ['5', '2', '$5x$', '0'], correctAnswer: '5', explanation: 'Похідна $5x$ дорівнює $5$, а похідна сталої $2$ дорівнює $0$. ' },
  { id: 'derivative-3', topicId: 'derivative', grade: 10, question: 'Обчисли $f\'(2)$ для $f(x)=x^2$.', options: ['2', '4', '8', '1'], correctAnswer: '4', explanation: '$f\'(x)=2x$, отже $f\'(2)=2\\cdot2=4$. ' },
  { id: 'derivative-4', topicId: 'derivative', grade: 10, question: 'Яка похідна сталої функції $f(x)=7$?', options: ['7', '1', '0', '$x$'], correctAnswer: '0', explanation: 'Похідна будь-якої сталої дорівнює нулю: $(7)\'=0$. ' },
  { id: 'derivative-5', topicId: 'derivative', grade: 10, question: 'Знайди похідну $f(x)=x^4-3x$.', options: ['$4x^3-3$', '$4x^3$', '$x^3-3$', '$4x-3$'], correctAnswer: '$4x^3-3$', explanation: 'Диференціюємо доданки: $(x^4)\'=4x^3$, $(-3x)\'=-3$. ' },
  { id: 'integrals-1', topicId: 'integrals', grade: 11, question: 'Обчисли $\\int 2x\\,dx$.', options: ['$x^2+C$', '$2x^2+C$', '$2+C$', '$x+C$'], correctAnswer: '$x^2+C$', explanation: 'Оскільки $(x^2)\'=2x$, первісна має вигляд $x^2+C$. ' },
  { id: 'integrals-2', topicId: 'integrals', grade: 11, question: 'Обчисли $\\int_0^2 1\\,dx$.', options: ['1', '2', '0', '4'], correctAnswer: '2', explanation: 'Первісна для $1$ — $F(x)=x$. Тоді $F(2)-F(0)=2$. ' },
  { id: 'integrals-3', topicId: 'integrals', grade: 11, question: 'Знайди первісну для $f(x)=3x^2$.', options: ['$x^3+C$', '$6x+C$', '$3x^3+C$', '$x^2+C$'], correctAnswer: '$x^3+C$', explanation: '$(x^3)\'=3x^2$, тому первісна дорівнює $x^3+C$. ' },
  { id: 'integrals-4', topicId: 'integrals', grade: 11, question: 'Обчисли $\\int_1^3 2\\,dx$.', options: ['2', '4', '6', '1'], correctAnswer: '4', explanation: 'Первісна — $2x$. Різниця значень: $2\\cdot3-2\\cdot1=4$. ' },
  { id: 'integrals-5', topicId: 'integrals', grade: 11, question: 'Чому дорівнює $\\int x\\,dx$?', options: ['$\\frac{x^2}{2}+C$', '$x^2+C$', '$1+C$', '$2x+C$'], correctAnswer: '$\\frac{x^2}{2}+C$', explanation: '$(\\frac{x^2}{2})\'=x$, отже це первісна для $x$. ' },
  { id: 'probability-statistics-1', topicId: 'probability-statistics', grade: 11, question: 'Яка ймовірність випадіння парного числа на чесному кубику?', options: ['$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{2}{3}$', '$\\frac{1}{6}$'], correctAnswer: '$\\frac{1}{2}$', explanation: 'Є 3 парні результати з 6: $P=\\frac{3}{6}=\\frac{1}{2}$. ' },
  { id: 'probability-statistics-2', topicId: 'probability-statistics', grade: 11, question: 'Знайди середнє арифметичне чисел 2, 4 і 6.', options: ['4', '3', '6', '12'], correctAnswer: '4', explanation: '$\\bar{x}=\\frac{2+4+6}{3}=4$. ' },
  { id: 'probability-statistics-3', topicId: 'probability-statistics', grade: 11, question: 'У мішку 2 червоні та 3 сині кульки. Яка ймовірність витягнути червону?', options: ['$\\frac{2}{5}$', '$\\frac{3}{5}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$'], correctAnswer: '$\\frac{2}{5}$', explanation: 'Сприятливих кульок 2, усього 5, тому ймовірність $\\frac{2}{5}$. ' },
  { id: 'probability-statistics-4', topicId: 'probability-statistics', grade: 11, question: 'Знайди медіану набору 1, 3, 7.', options: ['3', '1', '7', '11'], correctAnswer: '3', explanation: 'У впорядкованому наборі з трьох чисел медіана — середнє число, тобто 3. ' },
  { id: 'probability-statistics-5', topicId: 'probability-statistics', grade: 11, question: 'Яка ймовірність події, що обов’язково станеться?', options: ['1', '0', '$\\frac{1}{2}$', 'Залежить від кубика'], correctAnswer: '1', explanation: 'Достовірна подія має ймовірність $1$. ' },
  { id: 'stereometry-1', topicId: 'stereometry', grade: 11, question: 'Знайди об’єм куба з ребром 3 см.', options: ['$27\\text{ см}^3$', '$9\\text{ см}^3$', '$18\\text{ см}^3$', '$6\\text{ см}^3$'], correctAnswer: '$27\\text{ см}^3$', explanation: '$V=a^3=3^3=27\\text{ см}^3$. ' },
  { id: 'stereometry-2', topicId: 'stereometry', grade: 11, question: 'Обчисли об’єм циліндра з $r=2$ і $h=5$.', options: ['$20\\pi$', '$10\\pi$', '$25\\pi$', '$40\\pi$'], correctAnswer: '$20\\pi$', explanation: '$V=\\pi r^2h=\\pi\\cdot 2^2\\cdot5=20\\pi$. ' },
  { id: 'stereometry-3', topicId: 'stereometry', grade: 11, question: 'Знайди просторову діагональ паралелепіпеда зі сторонами 2, 3 і 6.', options: ['7', '6', '11', '5'], correctAnswer: '7', explanation: '$d=\\sqrt{2^2+3^2+6^2}=\\sqrt{49}=7$. ' },
  { id: 'stereometry-4', topicId: 'stereometry', grade: 11, question: 'Знайди об’єм кулі радіуса 3.', options: ['$36\\pi$', '$12\\pi$', '$9\\pi$', '$27\\pi$'], correctAnswer: '$36\\pi$', explanation: '$V=\\frac{4}{3}\\pi R^3=\\frac{4}{3}\\pi\\cdot27=36\\pi$. ' },
  { id: 'stereometry-5', topicId: 'stereometry', grade: 11, question: 'Яка площа основи циліндра радіуса 4?', options: ['$16\\pi$', '$8\\pi$', '$4\\pi$', '$32\\pi$'], correctAnswer: '$16\\pi$', explanation: 'Основа — коло, площа якого $S=\\pi r^2=\\pi\\cdot16=16\\pi$. ' },
];
