// Estado del juego
let gameState = {
    level: 1,
    points: 0,
    lives: 3,
    currentLanguage: 'java',
    currentQuestionIndex: 0,
    questionsAnswered: 0,
    questionsPerLevel: 5,
    selectedOption: null,
    currentQuestion: null
};

// Base de datos de preguntas
const questions = {
    java: [
        // 1. PARADIGMA DE PROGRAMACIÓN POO
        {
            topic: 'Paradigma POO',
            type: 'multiple-choice',
            question: '¿Qué es la Programación Orientada a Objetos (POO)?',
            options: [
                'Un paradigma que organiza el código en objetos que contienen datos y métodos',
                'Un lenguaje de programación específico',
                'Una herramienta de desarrollo',
                'Un sistema operativo'
            ],
            correct: 0,
            explanation: 'La POO es un paradigma de programación que organiza el código en objetos que encapsulan datos (atributos) y comportamientos (métodos).',
            difficulty: 1
        },
        {
            topic: 'Paradigma POO',
            type: 'code',
            question: 'Completa la clase Persona con un atributo nombre y un método saludar() que imprima "Hola, soy [nombre]"',
            codeTemplate: 'public class Persona {\n    // Agrega el atributo nombre\n    \n    // Agrega el método saludar()\n}',
            correctCode: 'public class Persona {\n    private String nombre;\n    \n    public void saludar() {\n        System.out.println("Hola, soy " + nombre);\n    }\n}',
            explanation: 'La clase debe tener un atributo privado "nombre" de tipo String y un método público "saludar()" que imprima el mensaje.',
            difficulty: 1
        },
        
        // 2. CLASE
        {
            topic: 'Clase',
            type: 'multiple-choice',
            question: '¿Qué es una clase en Java?',
            options: [
                'Un molde o plantilla para crear objetos',
                'Un objeto específico',
                'Un método',
                'Una variable'
            ],
            correct: 0,
            explanation: 'Una clase es un molde o plantilla que define las propiedades (atributos) y comportamientos (métodos) que tendrán los objetos creados a partir de ella.',
            difficulty: 1
        },
        {
            topic: 'Clase',
            type: 'code',
            question: 'Crea una clase llamada "Coche" con los atributos: marca (String), modelo (String) y año (int)',
            codeTemplate: '// Crea la clase Coche aquí',
            correctCode: 'public class Coche {\n    private String marca;\n    private String modelo;\n    private int año;\n}',
            explanation: 'Una clase se define con la palabra clave "class" seguida del nombre. Los atributos se declaran dentro de la clase.',
            difficulty: 1
        },
        
        // 3. MÉTODO Y ATRIBUTO
        {
            topic: 'Método y Atributo',
            type: 'multiple-choice',
            question: '¿Cuál es la diferencia entre un atributo y un método?',
            options: [
                'Los atributos almacenan datos, los métodos definen comportamientos',
                'No hay diferencia',
                'Los métodos almacenan datos, los atributos definen comportamientos',
                'Ambos son lo mismo'
            ],
            correct: 0,
            explanation: 'Los atributos son variables que almacenan el estado del objeto, mientras que los métodos son funciones que definen el comportamiento del objeto.',
            difficulty: 1
        },
        {
            topic: 'Método y Atributo',
            type: 'code',
            question: 'Agrega un método "acelerar()" a la clase Coche que incremente la velocidad (atributo int velocidad) en 10',
            codeTemplate: 'public class Coche {\n    private int velocidad = 0;\n    \n    // Agrega el método acelerar() aquí\n}',
            correctCode: 'public class Coche {\n    private int velocidad = 0;\n    \n    public void acelerar() {\n        velocidad += 10;\n    }\n}',
            explanation: 'El método acelerar() debe ser público, no retornar nada (void) y aumentar el atributo velocidad en 10.',
            difficulty: 2
        },
        
        // 4. VISIBILIDAD (PUBLIC, PRIVATE, PROTECTED)
        {
            topic: 'Visibilidad',
            type: 'multiple-choice',
            question: '¿Qué modificador de acceso permite que un atributo sea accesible solo dentro de la misma clase?',
            options: ['private', 'public', 'protected', 'default'],
            correct: 0,
            explanation: 'El modificador "private" restringe el acceso solo a la misma clase donde se declara.',
            difficulty: 2
        },
        {
            topic: 'Visibilidad',
            type: 'code',
            question: 'Corrige el código para que el atributo "saldo" sea privado y tenga un método público "obtenerSaldo()"',
            codeTemplate: 'public class Cuenta {\n    public double saldo;\n    \n    // Corrige aquí\n}',
            correctCode: 'public class Cuenta {\n    private double saldo;\n    \n    public double obtenerSaldo() {\n        return saldo;\n    }\n}',
            explanation: 'El atributo debe ser "private" y se accede mediante un método público "obtenerSaldo()" que retorna el valor.',
            difficulty: 2
        },
        
        // 5. ENCAPSULAMIENTO (GETTER Y SETTER)
        {
            topic: 'Encapsulamiento',
            type: 'multiple-choice',
            question: '¿Para qué sirven los métodos getter y setter?',
            options: [
                'Para acceder y modificar atributos privados de forma controlada',
                'Para crear nuevos objetos',
                'Para eliminar atributos',
                'Para imprimir mensajes'
            ],
            correct: 0,
            explanation: 'Los getters y setters permiten acceder y modificar atributos privados de forma controlada, aplicando validaciones si es necesario.',
            difficulty: 2
        },
        {
            topic: 'Encapsulamiento',
            type: 'code',
            question: 'Crea los métodos getter y setter para el atributo "edad" (int) con validación: la edad debe ser entre 0 y 120',
            codeTemplate: 'public class Persona {\n    private int edad;\n    \n    // Crea getter y setter aquí\n}',
            correctCode: 'public class Persona {\n    private int edad;\n    \n    public int getEdad() {\n        return edad;\n    }\n    \n    public void setEdad(int edad) {\n        if (edad >= 0 && edad <= 120) {\n            this.edad = edad;\n        }\n    }\n}',
            explanation: 'El getter retorna el valor. El setter valida que la edad esté entre 0 y 120 antes de asignarla.',
            difficulty: 3
        },
        
        // 6. CONSTRUCTOR Y SOBRECARGA
        {
            topic: 'Constructor',
            type: 'multiple-choice',
            question: '¿Qué es un constructor en Java?',
            options: [
                'Un método especial que se ejecuta al crear un objeto',
                'Un método normal',
                'Un atributo',
                'Una clase'
            ],
            correct: 0,
            explanation: 'Un constructor es un método especial que se ejecuta automáticamente cuando se crea un objeto y se usa para inicializar sus atributos.',
            difficulty: 2
        },
        {
            topic: 'Constructor',
            type: 'code',
            question: 'Crea dos constructores: uno sin parámetros y otro que reciba nombre y edad',
            codeTemplate: 'public class Persona {\n    private String nombre;\n    private int edad;\n    \n    // Crea los constructores aquí\n}',
            correctCode: 'public class Persona {\n    private String nombre;\n    private int edad;\n    \n    public Persona() {\n    }\n    \n    public Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n}',
            explanation: 'El primer constructor no recibe parámetros. El segundo recibe nombre y edad y los asigna usando "this".',
            difficulty: 3
        },
        
        // 7. AGREGACIÓN E HERENCIA
        {
            topic: 'Herencia',
            type: 'multiple-choice',
            question: '¿Qué palabra clave se usa en Java para heredar de una clase?',
            options: ['extends', 'implements', 'inherits', 'super'],
            correct: 0,
            explanation: 'La palabra clave "extends" se usa para indicar que una clase hereda de otra clase.',
            difficulty: 2
        },
        {
            topic: 'Herencia',
            type: 'code',
            question: 'Haz que la clase "Estudiante" herede de "Persona" y agregue un atributo "carrera"',
            codeTemplate: 'public class Persona {\n    protected String nombre;\n}\n\n// Crea la clase Estudiante que herede de Persona',
            correctCode: 'public class Persona {\n    protected String nombre;\n}\n\npublic class Estudiante extends Persona {\n    private String carrera;\n}',
            explanation: 'La clase Estudiante debe usar "extends Persona" para heredar y agregar su propio atributo "carrera".',
            difficulty: 3
        },
        
        // 8. MÉTODOS Y CLASES ABSTRACTOS
        {
            topic: 'Abstractos',
            type: 'multiple-choice',
            question: '¿Qué es una clase abstracta?',
            options: [
                'Una clase que no se puede instanciar directamente',
                'Una clase normal',
                'Un método',
                'Una interfaz'
            ],
            correct: 0,
            explanation: 'Una clase abstracta no se puede instanciar directamente, solo se usa como base para otras clases que la extienden.',
            difficulty: 3
        },
        {
            topic: 'Abstractos',
            type: 'code',
            question: 'Crea una clase abstracta "Animal" con un método abstracto "hacerSonido()"',
            codeTemplate: '// Crea la clase abstracta Animal',
            correctCode: 'public abstract class Animal {\n    public abstract void hacerSonido();\n}',
            explanation: 'Una clase abstracta se declara con "abstract class" y los métodos abstractos con "abstract" y sin implementación.',
            difficulty: 3
        },
        
        // 9. FINAL
        {
            topic: 'Final',
            type: 'multiple-choice',
            question: '¿Qué significa la palabra clave "final" en Java?',
            options: [
                'Que no se puede modificar o heredar',
                'Que es el último elemento',
                'Que es temporal',
                'Que es público'
            ],
            correct: 0,
            explanation: '"final" en una clase impide la herencia, en un método impide la sobrescritura, y en una variable la hace constante.',
            difficulty: 3
        },
        {
            topic: 'Final',
            type: 'code',
            question: 'Declara una constante "PI" con valor 3.14159 usando final',
            codeTemplate: 'public class Matematicas {\n    // Declara PI como constante final\n}',
            correctCode: 'public class Matematicas {\n    public static final double PI = 3.14159;\n}',
            explanation: 'Las constantes se declaran con "final", "static" (para que pertenezca a la clase) y se inicializan inmediatamente.',
            difficulty: 2
        },
        
        // 10. INTERFACES
        {
            topic: 'Interfaces',
            type: 'multiple-choice',
            question: '¿Qué palabra clave se usa para implementar una interfaz?',
            options: ['implements', 'extends', 'interface', 'abstract'],
            correct: 0,
            explanation: 'La palabra clave "implements" se usa para indicar que una clase implementa una interfaz.',
            difficulty: 2
        },
        {
            topic: 'Interfaces',
            type: 'code',
            question: 'Crea una interfaz "Volador" con un método "volar()" y haz que "Ave" la implemente',
            codeTemplate: '// Crea la interfaz Volador\n\n// Crea la clase Ave que la implementa',
            correctCode: 'public interface Volador {\n    void volar();\n}\n\npublic class Ave implements Volador {\n    public void volar() {\n        System.out.println("El ave está volando");\n    }\n}',
            explanation: 'La interfaz se declara con "interface" y la clase la implementa con "implements", proporcionando la implementación del método.',
            difficulty: 3
        },
        
        // 11. EXCEPCIONES
        {
            topic: 'Excepciones',
            type: 'multiple-choice',
            question: '¿Qué bloques se usan para manejar excepciones?',
            options: ['try-catch', 'if-else', 'for-while', 'switch-case'],
            correct: 0,
            explanation: 'El bloque "try" contiene código que puede lanzar excepciones y "catch" las captura y maneja.',
            difficulty: 2
        },
        {
            topic: 'Excepciones',
            type: 'code',
            question: 'Maneja la excepción de división por cero en el método dividir()',
            codeTemplate: 'public int dividir(int a, int b) {\n    return a / b;\n}',
            correctCode: 'public int dividir(int a, int b) {\n    try {\n        return a / b;\n    } catch (ArithmeticException e) {\n        System.out.println("Error: División por cero");\n        return 0;\n    }\n}',
            explanation: 'Se usa try-catch para capturar ArithmeticException cuando b es 0 y evitar el error de división por cero.',
            difficulty: 3
        },
        
        // 12. HILOS
        {
            topic: 'Hilos',
            type: 'multiple-choice',
            question: '¿Qué interfaz se implementa para crear un hilo en Java?',
            options: ['Runnable', 'Thread', 'Executable', 'Process'],
            correct: 0,
            explanation: 'La interfaz "Runnable" define el método run() que contiene el código que ejecutará el hilo.',
            difficulty: 3
        },
        {
            topic: 'Hilos',
            type: 'code',
            question: 'Crea una clase que implemente Runnable y ejecute un hilo que imprima números del 1 al 5',
            codeTemplate: '// Crea la clase que implemente Runnable',
            correctCode: 'public class Contador implements Runnable {\n    public void run() {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i);\n        }\n    }\n}\n\n// Uso:\nThread hilo = new Thread(new Contador());\nhilo.start();',
            explanation: 'La clase implementa Runnable con el método run() que contiene el código. Se crea un Thread y se inicia con start().',
            difficulty: 4
        },
        
        // 13. LISTAS
        {
            topic: 'Listas',
            type: 'multiple-choice',
            question: '¿Qué clase se usa comúnmente para crear listas dinámicas en Java?',
            options: ['ArrayList', 'Array', 'List', 'Collection'],
            correct: 0,
            explanation: 'ArrayList es una implementación de List que permite almacenar elementos de forma dinámica.',
            difficulty: 2
        },
        {
            topic: 'Listas',
            type: 'code',
            question: 'Crea un ArrayList de String, agrega tres nombres y luego imprime todos',
            codeTemplate: '// Crea y usa ArrayList aquí',
            correctCode: 'import java.util.ArrayList;\n\nArrayList<String> nombres = new ArrayList<>();\nnombres.add("Juan");\nnombres.add("María");\nnombres.add("Pedro");\n\nfor (String nombre : nombres) {\n    System.out.println(nombre);\n}',
            explanation: 'Se crea un ArrayList, se agregan elementos con add() y se recorre con un for-each para imprimirlos.',
            difficulty: 2
        },
        
        // 14. ENUM
        {
            topic: 'Enum',
            type: 'multiple-choice',
            question: '¿Qué es un enum en Java?',
            options: [
                'Un tipo especial que define un conjunto de constantes',
                'Un método',
                'Una clase normal',
                'Una variable'
            ],
            correct: 0,
            explanation: 'Un enum es un tipo especial que define un conjunto fijo de constantes con nombre.',
            difficulty: 2
        },
        {
            topic: 'Enum',
            type: 'code',
            question: 'Crea un enum "DiaSemana" con los días LUNES, MARTES, MIERCOLES, JUEVES, VIERNES',
            codeTemplate: '// Crea el enum DiaSemana',
            correctCode: 'public enum DiaSemana {\n    LUNES,\n    MARTES,\n    MIERCOLES,\n    JUEVES,\n    VIERNES\n}',
            explanation: 'Un enum se declara con "enum" seguido del nombre y las constantes separadas por comas.',
            difficulty: 2
        },
        
        // 15. JAVAFX
        {
            topic: 'JavaFX',
            type: 'multiple-choice',
            question: '¿Qué clase base se usa para crear una aplicación JavaFX?',
            options: ['Application', 'Stage', 'Scene', 'Node'],
            correct: 0,
            explanation: 'La clase Application es la clase base que debe extenderse para crear una aplicación JavaFX.',
            difficulty: 3
        },
        {
            topic: 'JavaFX',
            type: 'code',
            question: 'Crea una clase que extienda Application y muestre una ventana con el título "Mi App"',
            codeTemplate: 'import javafx.application.Application;\nimport javafx.stage.Stage;\n\n// Completa la clase',
            correctCode: 'import javafx.application.Application;\nimport javafx.stage.Stage;\n\npublic class MiApp extends Application {\n    public void start(Stage stage) {\n        stage.setTitle("Mi App");\n        stage.show();\n    }\n}',
            explanation: 'La clase extiende Application y sobrescribe start() para configurar y mostrar la ventana.',
            difficulty: 3
        },
        
        // 16. SERIALIZACIÓN Y ARCHIVOS
        {
            topic: 'Serialización',
            type: 'multiple-choice',
            question: '¿Qué interfaz debe implementar una clase para ser serializable?',
            options: ['Serializable', 'Cloneable', 'Comparable', 'Runnable'],
            correct: 0,
            explanation: 'La interfaz Serializable permite que los objetos se conviertan en bytes para guardarlos en archivos.',
            difficulty: 3
        },
        {
            topic: 'Serialización',
            type: 'code',
            question: 'Haz que la clase Persona sea serializable',
            codeTemplate: 'public class Persona {\n    private String nombre;\n}',
            correctCode: 'import java.io.Serializable;\n\npublic class Persona implements Serializable {\n    private String nombre;\n}',
            explanation: 'La clase debe implementar la interfaz Serializable para poder guardarse en archivos.',
            difficulty: 2
        }
    ],
    
    python: [
        // 1. ESTRUCTURAS DE CONTROL
        {
            topic: 'Estructuras de Control',
            type: 'multiple-choice',
            question: '¿Qué estructura se usa para tomar decisiones en Python?',
            options: ['if-elif-else', 'switch-case', 'select', 'choose'],
            correct: 0,
            explanation: 'Python usa if-elif-else para tomar decisiones. No tiene switch-case como otros lenguajes.',
            difficulty: 1
        },
        {
            topic: 'Estructuras de Control',
            type: 'code',
            question: 'Escribe un código que verifique si un número es positivo, negativo o cero',
            codeTemplate: 'numero = 5\n# Escribe el código aquí',
            correctCode: 'numero = 5\nif numero > 0:\n    print("Positivo")\nelif numero < 0:\n    print("Negativo")\nelse:\n    print("Cero")',
            explanation: 'Se usa if para positivo, elif para negativo y else para cero.',
            difficulty: 1
        },
        {
            topic: 'Estructuras de Control',
            type: 'multiple-choice',
            question: '¿Cuál es la diferencia entre "for" y "while" en Python?',
            options: [
                'for itera sobre secuencias, while repite mientras una condición sea verdadera',
                'No hay diferencia',
                'for es más rápido',
                'while solo funciona con números'
            ],
            correct: 0,
            explanation: 'for itera sobre elementos de una secuencia (lista, tupla, etc.), mientras que while repite mientras una condición sea verdadera.',
            difficulty: 2
        },
        {
            topic: 'Estructuras de Control',
            type: 'code',
            question: 'Escribe un ciclo for que imprima los números del 1 al 10',
            codeTemplate: '# Escribe el ciclo for aquí',
            correctCode: 'for i in range(1, 11):\n    print(i)',
            explanation: 'range(1, 11) genera números del 1 al 10 (el segundo parámetro es exclusivo).',
            difficulty: 1
        },
        {
            topic: 'Estructuras de Control',
            type: 'code',
            question: 'Escribe un ciclo while que sume números hasta que la suma sea mayor a 50',
            codeTemplate: 'suma = 0\nnumero = 1\n# Completa el ciclo while',
            correctCode: 'suma = 0\nnumero = 1\nwhile suma <= 50:\n    suma += numero\n    numero += 1',
            explanation: 'El while continúa mientras suma <= 50, incrementando suma y numero en cada iteración.',
            difficulty: 2
        },
        
        // 2. DICCIONARIOS, TUPLAS, LISTAS
        {
            topic: 'Colecciones',
            type: 'multiple-choice',
            question: '¿Cuál es la diferencia entre lista, tupla y diccionario?',
            options: [
                'Lista es mutable, tupla es inmutable, diccionario usa claves',
                'Son lo mismo',
                'Solo cambia el nombre',
                'No hay diferencia'
            ],
            correct: 0,
            explanation: 'Lista: mutable y ordenada. Tupla: inmutable y ordenada. Diccionario: mutable, no ordenado (antes de Python 3.7) y usa pares clave-valor.',
            difficulty: 2
        },
        {
            topic: 'Colecciones',
            type: 'code',
            question: 'Crea una lista con los números 1, 2, 3 y agrega el número 4',
            codeTemplate: '# Crea la lista y agrega 4',
            correctCode: 'mi_lista = [1, 2, 3]\nmi_lista.append(4)',
            explanation: 'Se crea la lista con corchetes y se agrega el 4 con el método append().',
            difficulty: 1
        },
        {
            topic: 'Colecciones',
            type: 'code',
            question: 'Crea una tupla con los valores "rojo", "verde", "azul"',
            codeTemplate: '# Crea la tupla aquí',
            correctCode: 'mi_tupla = ("rojo", "verde", "azul")',
            explanation: 'Las tuplas se crean con paréntesis y valores separados por comas.',
            difficulty: 1
        },
        {
            topic: 'Colecciones',
            type: 'code',
            question: 'Crea un diccionario con las claves "nombre" y "edad" con valores "Juan" y 25',
            codeTemplate: '# Crea el diccionario aquí',
            correctCode: 'persona = {"nombre": "Juan", "edad": 25}',
            explanation: 'Los diccionarios se crean con llaves {} y pares clave:valor separados por comas.',
            difficulty: 1
        },
        {
            topic: 'Colecciones',
            type: 'code',
            question: 'Accede al valor de la clave "edad" del diccionario persona y cámbialo a 30',
            codeTemplate: 'persona = {"nombre": "Juan", "edad": 25}\n# Accede y cambia la edad',
            correctCode: 'persona = {"nombre": "Juan", "edad": 25}\npersona["edad"] = 30',
            explanation: 'Se accede al valor con persona["edad"] y se asigna el nuevo valor.',
            difficulty: 2
        },
        {
            topic: 'Colecciones',
            type: 'code',
            question: 'Recorre la lista [10, 20, 30] e imprime cada elemento multiplicado por 2',
            codeTemplate: 'numeros = [10, 20, 30]\n# Recorre e imprime',
            correctCode: 'numeros = [10, 20, 30]\nfor num in numeros:\n    print(num * 2)',
            explanation: 'Se usa un for para recorrer la lista y se imprime cada elemento multiplicado por 2.',
            difficulty: 2
        }
    ]
};

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initializeGame();
    setupEventListeners();
    loadQuestion();
});

function initializeGame() {
    updateStats();
    updateProgress();
}

function setupEventListeners() {
    // Selector de lenguaje
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            gameState.currentLanguage = e.target.dataset.lang;
            gameState.currentQuestionIndex = 0;
            loadQuestion();
        });
    });
    
    // Botones
    document.getElementById('submit-btn').addEventListener('click', checkAnswer);
    document.getElementById('hint-btn').addEventListener('click', showHint);
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
}

function getQuestionsForLevel() {
    const allQuestions = questions[gameState.currentLanguage];
    const levelQuestions = allQuestions.filter(q => q.difficulty <= gameState.level);
    
    // Mezclar preguntas
    return shuffleArray([...levelQuestions]);
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function loadQuestion() {
    const levelQuestions = getQuestionsForLevel();
    if (levelQuestions.length === 0) {
        showGameOver();
        return;
    }
    
    gameState.currentQuestion = levelQuestions[gameState.currentQuestionIndex % levelQuestions.length];
    gameState.selectedOption = null;
    
    displayQuestion();
    hideFeedback();
    document.getElementById('submit-btn').style.display = 'block';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('code-input').value = gameState.currentQuestion.codeTemplate || '';
}

function displayQuestion() {
    const q = gameState.currentQuestion;
    
    document.getElementById('topic-badge').textContent = `Tema: ${q.topic}`;
    document.getElementById('question').textContent = q.question;
    
    if (q.type === 'multiple-choice') {
        document.getElementById('code-editor').style.display = 'none';
        displayOptions(q.options);
    } else {
        document.getElementById('code-editor').style.display = 'block';
        document.getElementById('options').innerHTML = '';
        if (q.codeTemplate) {
            document.getElementById('code-input').value = q.codeTemplate;
        }
    }
}

function displayOptions(options) {
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.dataset.index = index;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            gameState.selectedOption = index;
        });
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer() {
    const q = gameState.currentQuestion;
    let isCorrect = false;
    
    if (q.type === 'multiple-choice') {
        isCorrect = gameState.selectedOption === q.correct;
    } else {
        const userCode = document.getElementById('code-input').value.trim();
        isCorrect = checkCodeAnswer(userCode, q.correctCode);
    }
    
    if (isCorrect) {
        handleCorrectAnswer();
    } else {
        handleIncorrectAnswer();
    }
}

function checkCodeAnswer(userCode, correctCode) {
    // Normalizar código (eliminar espacios extra, saltos de línea, etc.)
    const normalize = (code) => {
        return code
            .replace(/\s+/g, ' ')
            .replace(/\s*\{\s*/g, ' { ')
            .replace(/\s*\}\s*/g, ' } ')
            .replace(/\s*\(\s*/g, ' ( ')
            .replace(/\s*\)\s*/g, ' ) ')
            .trim()
            .toLowerCase();
    };
    
    const userNormalized = normalize(userCode);
    const correctNormalized = normalize(correctCode);
    
    // Verificar palabras clave importantes
    const keywords = extractKeywords(correctCode);
    const userKeywords = extractKeywords(userCode);
    
    // Verificar que contenga las palabras clave principales
    let matches = 0;
    keywords.forEach(keyword => {
        if (userKeywords.includes(keyword)) {
            matches++;
        }
    });
    
    // Si coincide al menos 70% de las palabras clave, se considera correcto
    return matches >= keywords.length * 0.7 || userNormalized === correctNormalized;
}

function extractKeywords(code) {
    const keywords = [];
    const lines = code.split('\n');
    
    lines.forEach(line => {
        // Buscar palabras clave importantes
        const matches = line.match(/\b(public|private|protected|class|interface|extends|implements|void|int|String|double|boolean|return|if|else|for|while|def|import|print|return|try|catch|final|static|abstract)\b/gi);
        if (matches) {
            keywords.push(...matches.map(m => m.toLowerCase()));
        }
        
        // Buscar nombres de métodos y clases
        const methodMatches = line.match(/\b\w+\s*\(/g);
        if (methodMatches) {
            methodMatches.forEach(m => {
                const name = m.replace(/\s*\(/, '').trim();
                if (name && !keywords.includes(name.toLowerCase())) {
                    keywords.push(name.toLowerCase());
                }
            });
        }
    });
    
    return [...new Set(keywords)];
}

function handleCorrectAnswer() {
    gameState.points += 10 * gameState.level;
    gameState.questionsAnswered++;
    
    showFeedback(true, gameState.currentQuestion.explanation);
    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'block';
    
    // Verificar si sube de nivel
    if (gameState.questionsAnswered % gameState.questionsPerLevel === 0) {
        setTimeout(() => {
            levelUp();
        }, 2000);
    }
    
    updateStats();
    updateProgress();
}

function handleIncorrectAnswer() {
    gameState.lives--;
    
    showFeedback(false, gameState.currentQuestion.explanation, gameState.currentQuestion.correctCode);
    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'block';
    
    if (gameState.lives <= 0) {
        setTimeout(() => {
            showGameOver();
        }, 2000);
    }
    
    updateStats();
}

function showFeedback(isCorrect, explanation, correctCode = null) {
    const feedback = document.getElementById('feedback');
    feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.classList.add('show');
    
    let html = `<h3>${isCorrect ? '✅ ¡Correcto!' : '❌ Incorrecto'}</h3>`;
    html += `<p>${explanation}</p>`;
    
    if (!isCorrect && correctCode) {
        html += `<h4>Código correcto:</h4>`;
        html += `<pre><code>${correctCode}</code></pre>`;
    }
    
    feedback.innerHTML = html;
}

function hideFeedback() {
    const feedback = document.getElementById('feedback');
    feedback.classList.remove('show');
}

function showHint() {
    const q = gameState.currentQuestion;
    let hint = '';
    
    if (q.type === 'multiple-choice') {
        hint = `💡 Pista: ${q.explanation.substring(0, 100)}...`;
    } else {
        hint = `💡 Pista: Revisa la estructura del código. ${q.explanation.substring(0, 80)}...`;
    }
    
    alert(hint);
}

function nextQuestion() {
    gameState.currentQuestionIndex++;
    loadQuestion();
}

function levelUp() {
    gameState.level++;
    gameState.lives = Math.min(gameState.lives + 1, 5); // Máximo 5 vidas
    document.getElementById('new-level').textContent = gameState.level;
    document.getElementById('level-up-modal').classList.add('show');
    updateStats();
}

function closeLevelUpModal() {
    document.getElementById('level-up-modal').classList.remove('show');
}

function showGameOver() {
    document.getElementById('final-level').textContent = gameState.level;
    document.getElementById('final-points').textContent = gameState.points;
    document.getElementById('game-over-modal').classList.add('show');
}

function restartGame() {
    gameState = {
        level: 1,
        points: 0,
        lives: 3,
        currentLanguage: 'java',
        currentQuestionIndex: 0,
        questionsAnswered: 0,
        questionsPerLevel: 5,
        selectedOption: null,
        currentQuestion: null
    };
    
    document.getElementById('game-over-modal').classList.remove('show');
    updateStats();
    updateProgress();
    loadQuestion();
}

function updateStats() {
    document.getElementById('level').textContent = gameState.level;
    document.getElementById('points').textContent = gameState.points;
    document.getElementById('lives').textContent = gameState.lives;
}

function updateProgress() {
    const progress = (gameState.questionsAnswered % gameState.questionsPerLevel) / gameState.questionsPerLevel * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
}

