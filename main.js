const questions = [
    // --- I. Java Basics & Platform Independence (Q1-Q10) ---
    {
        question: "Output Prediction: What is the console output of this arithmetic statement?",
        explanation: "The output is **4**. In Java, `10/3` performs integer division, resulting in 3. `10%3` (modulo) results in the remainder, which is 1. Therefore, $3 + 1 = 4$.",
        answers: [
            { text: "3.3333333333333335", correct: false },
            { text: "3.1", correct: false },
            { text: "4", correct: true },
            { text: "3", correct: false },
        ],
        codeSnippet: "System.out.println(10/3 + 10%3);"
    },
    {
        question: "Which feature is NOT a guarantee of Java's 'Write Once, Run Anywhere' (WORA) philosophy?",
        explanation: "While Java aims for consistency, guaranteed identical **GUI rendering** is not fully achievable. The AWT/Swing libraries often rely on platform-native look-and-feel or the graphics capabilities of the host system, leading to minor variations.",
        answers: [
            { text: "Guaranteed identical GUI rendering across all platforms.", correct: true },
            { text: "Code compiles to platform-independent bytecode.", correct: false },
            { text: "Automatic memory management (Garbage Collection).", correct: false },
            { text: "The Java Virtual Machine (JVM) interprets the bytecode.", correct: false },
        ]
    },
    {
        question: "In Java, what is the key difference between a primitive type (`int`) and its wrapper class (`Integer`) regarding memory usage?",
        explanation: "Primitive types store their actual value directly on the Stack. Wrapper classes are objects, meaning their data is stored on the Heap, and a reference to that data is stored on the Stack. Objects require more memory overhead than primitives.",
        answers: [
            { text: "Primitive types store the value directly in the stack; Wrapper classes are objects stored on the heap.", correct: true },
            { text: "Wrapper classes are only stored in Stack memory.", correct: false },
            { text: "Primitive types are mutable, Wrapper classes are immutable.", correct: false },
            { text: "There is no difference in memory allocation; it's only a distinction in function calls.", correct: false },
        ]
    },
    {
        question: "Debugging: What is the result of using the bitwise XOR operator (^) on the binary numbers 0b1010 and 0b0110?",
        explanation: "The XOR (exclusive OR) operator returns 1 if the two bits are different, and 0 if they are the same.\n\n$1010 \\oplus 0110 = 1100$",
        answers: [
            { text: "0b1111", correct: false },
            { text: "0b0010", correct: false },
            { text: "0b1100", correct: true },
            { text: "0b1000", correct: false },
        ]
    },
    {
        question: "Why does Java use Unicode for character representation, and what is the size of the `char` data type?",
        explanation: "Java uses Unicode to support international character sets and symbols. A `char` variable is 16 bits (2 bytes) to accommodate the wide range of Unicode characters.",
        answers: [
            { text: "To support international character sets; 16 bits (2 bytes).", correct: true },
            { text: "To save memory; 8 bits (1 byte).", correct: false },
            { text: "To support ASCII only; 8 bits (1 byte).", correct: false },
            { text: "To allow for signed integers; 32 bits (4 bytes).", correct: false },
        ]
    },
    {
        question: "Compare Stack memory and Heap memory based on what they primarily store in a Java application. ",
        explanation: "The Stack stores method invocation details, local variables, and references to objects. The Heap is the runtime data area from which memory for all objects (including arrays and wrapper classes) is allocated.",
        answers: [
            { text: "Stack stores references and local primitives; Heap stores objects.", correct: true },
            { text: "Stack stores objects; Heap stores primitive types.", correct: false },
            { text: "Heap is used for static variables; Stack is used for class definitions.", correct: false },
            { text: "Both Stack and Heap are managed exclusively by the Garbage Collector.", correct: false },
        ]
    },
    {
        question: "When is the Garbage Collector (GC) executed, and what is the technical term for its execution timing?",
        explanation: "The GC runs automatically and non-deterministically when the JVM detects low memory or when memory pressure requires freeing up space. It is not scheduled by the user.",
        answers: [
            { text: "When the JVM needs more memory; executed non-deterministically.", correct: true },
            { text: "When the method finishes; executed deterministically.", correct: false },
            { text: "When `System.gc()` is called; executed on demand.", correct: false },
            { text: "At the end of the program execution; executed deterministically.", correct: false },
        ]
    },
    {
        question: "If you define a constant as `public static final int VALUE = 10;` within a class, which memory area stores this variable?",
        explanation: "Static variables are class-level members, not tied to a specific object. They are stored in the Method Area (often referred to as the Class/Static Area) when the class is loaded.",
        answers: [
            { text: "Method Area (Class/Static Area)", correct: true },
            { text: "Stack memory", correct: false },
            { text: "Heap memory", correct: false },
            { text: "Local variable table", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of `System.out.println(0.1 + 0.2 == 0.3);` and why?",
        explanation: "The output is **false**. Java uses IEEE 754 standard for floating-point numbers, which can lead to small rounding errors. The result of $0.1 + 0.2$ is slightly different from $0.3$ due to binary representation.",
        answers: [
            { text: "false", correct: true },
            { text: "true", correct: false },
            { text: "0.3", correct: false },
            { text: "Compiler error", correct: false },
        ]
    },
    {
        question: "Debugging: Which statement is true about the `==` operator when used with two non-null `String` objects?",
        explanation: "The `==` operator checks for reference equality (if two variables point to the same memory location/object). To check for content equality, you must use the `.equals()` method.",
        answers: [
            { text: "It checks if the two references point to the exact same object in memory.", correct: true },
            { text: "It checks if the content of the strings are equal.", correct: false },
            { text: "It compares the hash codes of the strings.", correct: false },
            { text: "It performs an unmanaged comparison that is deprecated.", correct: false },
        ]
    },

    // --- II. Defining the Scope of Variables (Q11-Q20) ---
    {
        question: "Define the scope of a **local variable** declared within a `try` block.",
        explanation: "The variable is only accessible within the `try` block (Block Scope) and cannot be accessed in the associated `catch` or `finally` blocks because it goes out of scope when the `try` block finishes.",
        answers: [
            { text: "Block Scope: It is only accessible within the `try` block.", correct: true },
            { text: "Method Scope: It is accessible anywhere within the entire method.", correct: false },
            { text: "It is accessible in the `try` and `catch` blocks.", correct: false },
            { text: "Class Scope: It is accessible throughout the class.", correct: false },
        ]
    },
    {
        question: "Debugging: Why does a compiler error occur if a local variable is declared in a method but not explicitly initialized before being used?",
        explanation: "Local variables are **not automatically initialized** to a default value (like instance variables are). The compiler forces initialization before use to prevent the program from running with unpredictable or garbage values.",
        answers: [
            { text: "Local variables are not automatically initialized, leading to possible garbage values.", correct: true },
            { text: "The Java Language Specification requires all variables to be explicitly initialized.", correct: false },
            { text: "It causes an immediate runtime exception.", correct: false },
            { text: "The variable is not yet allocated on the Stack.", correct: false },
        ]
    },
    {
        question: "What is the scope limitation of a variable declared within the **initialization part** of an enhanced `for` loop (or 'for-each' loop)?",
        explanation: "The loop control variable is **block-scoped** to the body of the `for` loop. It is inaccessible outside of that specific block once the loop completes.",
        answers: [
            { text: "Class scope: Accessible only by static methods.", correct: false },
            { text: "Block scope: Accessible only within the `for` loop body.", correct: true },
            { text: "Method scope: Accessible throughout the entire method.", correct: false },
            { text: "Global scope: Accessible by any class in the package.", correct: false },
        ]
    },
    {
        question: "Access Modifiers: If an instance variable is declared with the **default (package-private)** access modifier, where is it accessible?",
        explanation: "The default access modifier means the variable is accessible only by classes that belong to the **same package** as the class containing the variable.",
        answers: [
            { text: "Only within the class itself.", correct: false },
            { text: "Within the same package only.", correct: true },
            { text: "Within the same package and by all subclasses.", correct: false },
            { text: "By any class in any package.", correct: false },
        ]
    },
    {
        question: "In a class, compare the initialization timing of an **instance variable** and a **static variable**.",
        explanation: "Static variables belong to the class and are initialized once when the class is loaded. Instance variables belong to objects and are initialized every time a new object is created.",
        answers: [
            { text: "Instance: when object created; Static: when class loaded.", correct: true },
            { text: "Both are initialized when the class is loaded.", correct: false },
            { text: "Instance: when class loaded; Static: when object created.", correct: false },
            { text: "Both are initialized by the first method call.", correct: false },
        ]
    },
    {
        question: "What access modifier provides the broadest scope, including access to subclasses **in different packages**?",
        explanation: "`protected` members are accessible within the same package, and they are also accessible by any subclass of that class, even if the subclass is in a different package.",
        answers: [
            { text: "public", correct: false },
            { text: "protected", correct: true },
            { text: "default (package-private)", correct: false },
            { text: "private", correct: false },
        ]
    },
    {
        question: "Debugging: Why can an anonymous inner class only access **final** or **effectively final** local variables from the enclosing method?",
        explanation: "This is because the inner class instance may exist after the enclosing method has finished (and the local variable's stack frame has been destroyed). The `final` keyword ensures the value can be safely copied for the inner class's use.",
        answers: [
            { text: "To prevent the inner class from modifying the variable.", correct: false },
            { text: "The inner class instance may outlive the local variable's stack frame.", correct: true },
            { text: "Only final variables are allocated on the Heap.", correct: false },
            { text: "It is a performance optimization for the compiler.", correct: false },
        ]
    },
    {
        question: "What happens to the memory occupied by local variables once the method they belong to completes execution?",
        explanation: "Local variables exist on the thread's Stack. When a method returns, its stack frame is popped off the Stack, and the memory allocated for those local variables is immediately released.",
        answers: [
            { text: "The local variables are popped off the Stack and the memory is released.", correct: true },
            { text: "The memory is marked for Garbage Collection.", correct: false },
            { text: "The memory remains reserved until the program terminates.", correct: false },
            { text: "The variables are transferred to the Heap.", correct: false },
        ]
    },
    {
        question: "Which scope level would you use for a variable that needs to be accessed by **all instances** of a class, but not by outside classes?",
        explanation: "To be accessed by all instances (class-level), it must be `static`. To restrict access to outside classes (but allow it within the package), the access modifier should be `default` (package-private).",
        answers: [
            { text: "public final", correct: false },
            { text: "static default (package-private)", correct: true },
            { text: "private instance", correct: false },
            { text: "protected static", correct: false },
        ]
    },
    {
        question: "If you declare a variable inside a nested block (e.g., inside an `if` statement), and a variable with the same name exists in the outer method block, what principle applies?",
        explanation: "**Shadowing** occurs when a local variable in an inner scope has the same name as a variable in an outer scope. The inner variable takes precedence and effectively hides the outer variable within the inner block.",
        answers: [
            { text: "Shadowing: The inner variable hides the outer one.", correct: true },
            { text: "Overloading: Both variables can be used simultaneously.", correct: false },
            { text: "Compiler Error: Duplicate variable names are never allowed.", correct: false },
            { text: "Ambiguity: The compiler asks the user to choose.", correct: false },
        ]
    },

    // --- III. Structure of a Java Class & OOP (Q21-Q30) ---
    {
        question: "In the context of **Encapsulation**, what is the primary role of a **setter** method?",
        explanation: "The primary purpose of a setter (mutator) is not just to change the value, but to control how the value is changed, usually by implementing **input validation** and business logic to protect the internal state.",
        answers: [
            { text: "To return the value of a private field.", correct: false },
            { text: "To control how a private instance variable is modified, allowing for input validation.", correct: true },
            { text: "To initialize a static field.", correct: false },
            { text: "To enforce method overriding.", correct: false },
        ]
    },
    {
        question: "Polymorphism: What mechanism determines which overridden method version to execute at runtime?",
        explanation: "This is the core concept of Runtime Polymorphism. **Dynamic Method Dispatch** (or virtual method invocation) uses the actual object's type, not the reference type, to call the correct overridden method.",
        answers: [
            { text: "Method Overloading", correct: false },
            { text: "Static Binding", correct: false },
            { text: "Dynamic Method Dispatch (Runtime Polymorphism)", correct: true },
            { text: "JIT Compiler Optimization", correct: false },
        ]
    },
    {
        question: "What happens if you fail to define any constructors in a Java class?",
        explanation: "If you do not define any constructor, the Java compiler automatically inserts a **default, no-argument, public constructor** into the bytecode to ensure the class can be instantiated.",
        answers: [
            { text: "A compilation error occurs.", correct: false },
            { text: "The class cannot be instantiated.", correct: false },
            { text: "The compiler provides a default, no-argument public constructor.", correct: true },
            { text: "The class is automatically declared abstract.", correct: false },
        ]
    },
    {
        question: "Debugging: A class member has the access modifier `private`. Where is it accessible?",
        explanation: "The `private` modifier provides the strictest level of encapsulation. The member is accessible only within the class where it is declared, even if other classes in the same package try to access it.",
        answers: [
            { text: "Only within the same class.", correct: true },
            { text: "Within the same package.", correct: false },
            { text: "Within the class and its subclasses.", correct: false },
            { text: "Only by static methods.", correct: false },
        ]
    },
    {
        question: "Define the difference between **Method Overloading** and **Method Overriding**.",
        explanation: "Overloading is defining multiple methods in the same class with the same name but different parameters (compile-time). Overriding is redefining a method in a subclass with the same signature (runtime).",
        answers: [
            { text: "Overloading is compile-time (different parameters); Overriding is runtime (same signature).", correct: true },
            { text: "Overloading requires inheritance; Overriding does not.", correct: false },
            { text: "Overloading changes the return type; Overriding must keep the return type the same.", correct: false },
            { text: "Overloading occurs in subclasses; Overriding occurs in the same class.", correct: false },
        ]
    },
    {
        question: "Abstraction: What is the primary restriction on a Java class that implements an interface?",
        explanation: "An implementing class must provide a concrete body for every abstract method declared in the interface. If it fails to do so, the implementing class must be declared as `abstract`.",
        answers: [
            { text: "It must provide an implementation for all abstract methods in the interface or be declared abstract itself.", correct: true },
            { text: "It cannot define its own methods or variables.", correct: false },
            { text: "It can only extend one other class.", correct: false },
            { text: "It must only contain static and final fields.", correct: false },
        ]
    },
    {
        question: "Which Java keyword prevents a class from being subclassed (inherited)?",
        explanation: "The `final` keyword can be applied to a class, method, or variable. When applied to a class, it prevents any other class from inheriting from it.",
        answers: [
            { text: "static", correct: false },
            { text: "abstract", correct: false },
            { text: "final", correct: true },
            { text: "sealed", correct: false },
        ]
    },
    {
        question: "Output Prediction: In an inheritance hierarchy, which class's static block executes first?",
        explanation: "Class loading is performed hierarchically. When a class is accessed, its superclass is loaded first, then the superclass's superclass, and so on. Therefore, the highest class in the hierarchy (closest to `Object`) is initialized first.",
        answers: [
            { text: "The class containing the `main` method.", correct: false },
            { text: "The lowest class (most derived) in the hierarchy.", correct: false },
            { text: "The highest class in the hierarchy (closest to `Object`).", correct: true },
            { text: "All static blocks execute simultaneously.", correct: false },
        ]
    },
    {
        question: "What is the purpose of the keyword `this` in a constructor that calls another constructor in the same class?",
        explanation: "When used as a method call (e.g., `this(a, b);`), it invokes another constructor in the same class, enabling **Constructor Chaining**. It must be the first statement in the calling constructor.",
        answers: [
            { text: "To call a method in the superclass.", correct: false },
            { text: "To invoke a method within the current instance.", correct: false },
            { text: "To facilitate Constructor Chaining within the same class.", correct: true },
            { text: "To refer to the current class definition.", correct: false },
        ]
    },
    {
        question: "How does Java achieve **multiple inheritance of *type*** without suffering from the Diamond Problem?",
        explanation: "Java uses Interfaces, which define a contract (type) but do not provide concrete implementations (state or methods before Java 8/9). This avoids the ambiguity (Diamond Problem) that arises when inheriting conflicting state or method bodies from two parent classes.",
        answers: [
            { text: "Through the use of Interfaces, which define type but no state/implementation.", correct: true },
            { text: "By using the `virtual` keyword.", correct: false },
            { text: "By allowing only one class to be a parent, and others to be abstract classes.", correct: false },
            { text: "By using static methods that can be inherited from multiple parents.", correct: false },
        ]
    },

    // --- IV. Execution & Command Line (Q31-Q40) ---
    {
        question: "When compiling a Java source file using `javac`, what file is created that the JVM actually executes?",
        explanation: "`javac` translates the human-readable `.java` source code into platform-independent **bytecode**, which is stored in a `.class` file. The JVM executes this bytecode.",
        answers: [
            { text: "A `.java` file.", correct: false },
            { text: "A `.exe` file.", correct: false },
            { text: "A `.class` file containing Java bytecode.", correct: true },
            { text: "A `.jar` file.", correct: false },
        ]
    },
    {
        question: "Explain the significance of the `String[] args` parameter in the `main` method.",
        explanation: "The `String[] args` parameter holds the **command-line arguments** that were passed to the program when it was launched from the console (e.g., `java MyClass arg1 arg2`).",
        answers: [
            { text: "It is a placeholder and always empty.", correct: false },
            { text: "It holds the command-line arguments passed to the program as an array of strings.", correct: true },
            { text: "It is required for Garbage Collection.", correct: false },
            { text: "It defines the return value of the method.", correct: false },
        ]
    },
    {
        question: "Debugging: What is the minimal correct signature required for the `main` method for a class to be runnable from the command line?",
        explanation: "The method must be `public` (accessible to the JVM), `static` (invocable without an object), return `void`, and accept an array of `String` arguments.",
        answers: [
            { text: "public void main(String[] args)", correct: false },
            { text: "public static void main(String... args)", correct: true }, // Varargs form is also acceptable
            { text: "static void main(String[] args)", correct: false },
            { text: "public static int main(String[] args)", correct: false },
        ]
    },
    {
        question: "What is the role of the **Class Loader Subsystem** in the JVM during program execution? ",
        explanation: "The Class Loader is responsible for finding, loading, and initializing class files (`.class`) into memory before they are executed. This involves the steps of Loading, Linking (Verification, Preparation, Resolution), and Initialization.",
        answers: [
            { text: "It manages the thread execution order.", correct: false },
            { text: "It converts bytecode to native machine code.", correct: false },
            { text: "It loads class files into memory and prepares them for execution.", correct: true },
            { text: "It handles system input and output.", correct: false },
        ]
    },
    {
        question: "Which command line tool is used to execute the bytecode in a `.class` file that contains the `main` method?",
        explanation: "The `javac` tool compiles the code. The **`java`** tool is the JVM launcher that executes the compiled bytecode.",
        answers: [
            { text: "javap", correct: false },
            { text: "javac", correct: false },
            { text: "java", correct: true },
            { text: "jar", correct: false },
        ]
    },
    {
        question: "Output Prediction: If `args` contains `{\"10\", \"20\"}` when the program starts, what is the output of the following statement?",
        explanation: "The elements of `args` are strings. The `+` operator performs string concatenation, resulting in the string \"1020\", not the integer addition 30.",
        answers: [
            { text: "30", correct: false },
            { text: "1020", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "Runtime Exception", correct: false },
        ],
        codeSnippet: "System.out.println(args[0] + args[1]);"
    },
    {
        question: "What is the difference between running a `.jar` file using `java -jar App.jar` and running a class using `java MyClass`?",
        explanation: "The `java -jar` command relies on the `Main-Class` entry found in the JAR's `MANIFEST.MF` file to identify the entry point, whereas `java MyClass` explicitly names the class to execute.",
        answers: [
            { text: "The `java -jar` command executes the Main-Class defined in the MANIFEST.MF file.", correct: true },
            { text: "The `java` command is used for compilation; `java -jar` is used for execution.", correct: false },
            { text: "`java -jar` allows for multiple main methods.", correct: false },
            { text: "`java MyClass` is deprecated.", correct: false },
        ]
    },
    {
        question: "How is the standard error stream (`System.err`) different from the standard output stream (`System.out`) in the context of console execution?",
        explanation: "`System.err` is typically used for error logging and is often configured to be unbuffered, meaning the output appears immediately, which is crucial for timely error reporting.",
        answers: [
            { text: "`System.err` is typically unbuffered, ensuring immediate display for errors.", correct: true },
            { text: "They point to different locations on the console.", correct: false },
            { text: "`System.err` is only used inside `catch` blocks.", correct: false },
            { text: "`System.out` is static, while `System.err` is an instance variable.", correct: false },
        ]
    },
    {
        question: "Debugging: If you receive a `java.lang.NoClassDefFoundError` at runtime, what is the most likely cause?",
        explanation: "This error means the class was successfully compiled, but the Class Loader could not locate the necessary `.class` file (or a dependency) when the program tried to use it at runtime. This often indicates a classpath issue.",
        answers: [
            { text: "The class file was present at compile time but could not be found or loaded at runtime.", correct: true },
            { text: "A major error occurred inside the executed method.", correct: false },
            { text: "The class did not have a default constructor.", correct: false },
            { text: "A memory leak occurred on the Heap.", correct: false },
        ]
    },
    {
        question: "Describe the role of the **Just-In-Time (JIT) Compiler** in the JVM.",
        explanation: "The JIT compiler is part of the JVM that converts frequently executed or 'hot' portions of bytecode into **native machine code** during runtime. This translation significantly boosts execution speed.",
        answers: [
            { text: "It converts frequently executed bytecode into native machine code during runtime.", correct: true },
            { text: "It compiles Java source code into bytecode before execution starts.", correct: false },
            { text: "It manages the Stack and Heap memory.", correct: false },
            { text: "It ensures the bytecode is secure and virus-free.", correct: false },
        ]
    },

    // --- V. Imports, Packages, and Access Control (Q41-Q50) ---
    {
        question: "Debugging: Why is it generally considered bad practice to use wildcard imports (e.g., `import java.util.*;`)?",
        explanation: "Wildcard imports bring in every class from a package. This can lead to **namespace conflicts** (or ambiguity errors) if two different imported packages contain classes with the same name.",
        answers: [
            { text: "It slows down compilation significantly.", correct: false },
            { text: "It can lead to namespace conflicts (ambiguity errors).", correct: true },
            { text: "It prevents the use of the default access modifier.", correct: false },
            { text: "The compiler will not accept it for core Java packages.", correct: false },
        ]
    },
    {
        question: "What is the implicit import that Java automatically adds to every source file, making core classes accessible?",
        explanation: "The `java.lang` package, which contains fundamental classes like `Object`, `String`, and `System`, is automatically imported by the compiler.",
        answers: [
            { text: "import java.io.*;", correct: false },
            { text: "import java.util.*;", correct: false },
            { text: "import java.lang.*;", correct: true },
            { text: "import java.net.*;", correct: false },
        ]
    },
    {
        question: "If you have two different packages, `pkg.util` and `pkg.core`, and a class `Helper` in both, how do you resolve the conflict?",
        explanation: "When two imported packages contain a class with the same name, you must use the **Fully Qualified Class Name (FQCN)** to explicitly specify which class you intend to use, thus resolving the ambiguity.",
        answers: [
            { text: "Use the `import static` statement for both.", correct: false },
            { text: "Use the Fully Qualified Class Name (FQCN) for one or both classes.", correct: true },
            { text: "Change the name of the `Helper` class in one of the packages.", correct: false },
            { text: "The compiler automatically chooses the first one it finds.", correct: false },
        ]
    },
    {
        question: "What is the primary purpose of defining a class within a **package**?",
        explanation: "Packages serve two main functions: to **organize classes** logically, and to **control access** (specifically via the package-private/default access level).",
        answers: [
            { text: "To define a class's execution thread.", correct: false },
            { text: "To organize classes and control package-private access.", correct: true },
            { text: "To make all methods in the class static.", correct: false },
            { text: "To prevent the class from being instantiated.", correct: false },
        ]
    },
    {
        question: "Debugging: If a file starts with `package com.example.app;`, and the file is named `Test.java`, what must be the directory path relative to the source root?",
        explanation: "Java requires the package name to match the directory structure. The source file must be located in a folder structure that mirrors the package declaration.",
        answers: [
            { text: "The file must be located in the folder structure `com/example/app/`.", correct: true },
            { text: "The file must be placed directly in the source root.", correct: false },
            { text: "The file must be placed in a folder named `Test`.", correct: false },
            { text: "The file must be placed in a folder named `app`.", correct: false },
        ]
    },
    {
        question: "What is the only circumstance in which you can access a `private` member of another class?",
        explanation: "Privacy is enforced at the class level, not the object level. A method inside `ClassA` can access the `private` members of *any* `ClassA` object, including objects created outside that method.",
        answers: [
            { text: "When the access occurs from within the same class.", correct: true },
            { text: "When the other class is in the same package.", correct: false },
            { text: "When the other class is a subclass.", correct: false },
            { text: "Never; private means only the object itself can see it.", correct: false },
        ]
    },
    {
        question: "Static Import: What is the use case for a static import?",
        explanation: "Static imports allow you to use static members (fields or methods) without having to specify the class name (e.g., using `PI` instead of `Math.PI` or `out` instead of `System.out`).",
        answers: [
            { text: "To make a class's methods non-static.", correct: false },
            { text: "To import static members so they can be used without the class name prefix.", correct: true },
            { text: "To import all classes in a package simultaneously.", correct: false },
            { text: "To ensure a method is available at compile time.", correct: false },
        ]
    },
    {
        question: "Can you place a package declaration anywhere other than the top of a Java source file?",
        explanation: "The `package` statement is a directive that must appear as the very first non-comment, non-whitespace line in a Java source file.",
        answers: [
            { text: "Yes, it can follow import statements.", correct: false },
            { text: "Yes, it can be placed anywhere before the class definition.", correct: false },
            { text: "No, the `package` statement must be the very first non-comment line.", correct: true },
            { text: "It is optional and not required in a source file.", correct: false },
        ]
    },
    {
        question: "Explain how **Encapsulation** directly supports the principle of **High Cohesion**.",
        explanation: "Encapsulation groups data and the methods that operate on that data into a single unit (the class). High Cohesion means keeping related responsibilities together, which is exactly what a well-encapsulated class achieves.",
        answers: [
            { text: "Encapsulation prevents one class from changing another's state, increasing coupling.", correct: false },
            { text: "It groups related data and behavior into a single unit, maximizing internal dependency.", correct: true },
            { text: "It allows all class members to be accessed publicly.", correct: false },
            { text: "It minimizes the number of public methods a class has.", correct: false },
        ]
    },
    {
        question: "If a method in Class A needs to use a member in Class B, which is in a different package and declared with `protected` access, what must be true?",
        explanation: "The `protected` access modifier allows access outside the package **only** if the accessing class (Class A) is a subclass (extends) of the class owning the member (Class B).",
        answers: [
            { text: "Class A must import Class B's package.", correct: false },
            { text: "Class A must extend (subclass) Class B.", correct: true },
            { text: "The member's access modifier will be promoted to public.", correct: false },
            { text: "It is only possible if Class B is an interface.", correct: false },
        ]
    },
    {
        question: "Debugging: Which of the following statements will result in a **compilation error** due to improper initialization or casting?",
        explanation: "Casting a `long` literal to a `float` is implicit and safe, but assigning `float` to `long` (Q4) is not. Java requires explicit casting (`(long)f`) because of the potential loss of precision and data size conflict.",
        answers: [
            { text: "float f = 100L;", correct: false },
            { text: "int i = (int) 10.5;", correct: false },
            { text: "long l = 3.14f;", correct: true }, // ERROR: Lossy conversion (float to long needs explicit cast)
            { text: "byte b = (byte) 257;", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet, considering integer promotion?",
        explanation: "When byte arithmetic is performed, operands are promoted to `int`. `b1` is promoted to `(int) 100`. The result of $100 + 28$ is 128, which is an `int`. Assigning 128 (int) to a `byte` requires an explicit cast, otherwise it's a compile-time error. Without the cast, the literal '128' is too large for byte range [-128, 127].",
        answers: [
            { text: "128", correct: false },
            { text: "Compilation Error", correct: true },
            { text: "-128", correct: false },
            { text: "0", correct: false },
        ],
        codeSnippet: "byte b1 = 100;\nbyte b2 = 28;\nbyte result = b1 + b2; // Error line"
    },
    {
        question: "Casting: Which implicit casting sequence happens when a `char` variable is added to an `int` variable?",
        explanation: "Java performs widening primitive conversion. A `char` (16 bits, unsigned value) is first widened to an `int` (32 bits, signed value) using its Unicode value before the addition operation occurs. The result is an `int`.",
        answers: [
            { text: "char -> short -> int", correct: false },
            { text: "char -> int", correct: true },
            { text: "char -> byte -> int", correct: false },
            { text: "char remains char; addition results in double.", correct: false },
        ]
    },
    {
        question: "Debugging: What is the precise reason for the compiler error in the following code?",
        explanation: "The literal `3_000_000_000` is too large for the default integer type (`int`). Since it exceeds $2^{31}-1$, it must be suffixed with `L` or `l` to be recognized as a `long` literal. ",
        answers: [
            { text: "The underscores are not allowed in numeric literals.", correct: false },
            { text: "The literal is too large for the default `int` type and requires the 'L' suffix.", correct: true },
            { text: "The variable `i` should be declared as `double`.", correct: false },
            { text: "A `long` variable cannot be initialized directly.", correct: false },
        ],
        codeSnippet: "long i = 3_000_000_000;"
    },
    {
        question: "When is the only time Java allows implicit (automatic) narrowing primitive conversion?",
        explanation: "Narrowing conversion is generally forbidden implicitly because it can lose data. The sole exception is when initializing a `byte`, `short`, or `char` with a **compile-time constant** literal expression, provided the value is within the variable's range.",
        answers: [
            { text: "When assigning a `double` to a `float`.", correct: false },
            { text: "When assigning a `long` to an `int` if the value is less than 2 billion.", correct: false },
            { text: "When initializing a `byte`, `short`, or `char` with a small, compile-time constant `int` literal.", correct: true },
            { text: "Implicit narrowing never occurs under any circumstances.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following floating-point operation?",
        explanation: "Floating-point numbers are promoted to `double` during arithmetic. $1.0f / 0.0f$ results in **Infinity** (not an exception), as dividing a non-zero float/double by zero float/double is defined in IEEE 754.",
        answers: [
            { text: "0", correct: false },
            { text: "java.lang.ArithmeticException", correct: false },
            { text: "Infinity", correct: true },
            { text: "NaN", correct: false },
        ],
        codeSnippet: "float f1 = 1.0f;\nfloat f2 = 0.0f;\nSystem.out.println(f1 / f2);"
    },
    {
        question: "Which of the following data types uses the least amount of memory in Java?",
        explanation: "A `boolean` in the Java specification technically requires only 1 bit, but for array and memory allocation efficiency, it is often stored using 1 byte (8 bits). However, `byte` (8 bits) and `boolean` are the smallest primitive types.",
        answers: [
            { text: "short", correct: false },
            { text: "char", correct: false },
            { text: "byte", correct: true },
            { text: "int", correct: false },
        ]
    },
    {
        question: "Which of these expressions will evaluate to `true`?",
        explanation: "The Unicode value of 'A' is 65. The Unicode value of 'B' is 66. When comparing mixed types, the `char` is promoted to `int`. $65 > 64$ is true. $65 == 66$ is false. The other options involve incompatible types or incorrect comparisons.",
        answers: [
            { text: "('A' > 64)", correct: true },
            { text: "(10.0f == 10.0)", correct: false },
            { text: "(10 == 10L)", correct: true }, // The 10 is promoted to long
            { text: "('A' == 'B')", correct: false },
        ]
    },
    {
        question: "Debugging: Why does the following code snippet compile successfully but produce incorrect results if the value of `b` exceeds 127?",
        explanation: "When `b` is cast to a `byte`, the high-order bits are truncated (narrowing). If `b=128`, it wraps around to -128. The compiler doesn't error because the explicit cast signals intent, but the data loss/wrap-around is a runtime logical error.",
        answers: [
            { text: "The explicit cast `(byte)` signals intent, but the narrowing conversion truncates bits.", correct: true },
            { text: "The `byte` variable automatically promotes to `int` for assignment.", correct: false },
            { text: "The literal 200 is treated as a `long`.", correct: false },
            { text: "A runtime exception (ArithmeticException) is thrown.", correct: false },
        ],
        codeSnippet: "int b = 200;\nbyte a = (byte) b;"
    },
    {
        question: "What is the **default value** assigned to an uninitialized instance field of type `long`?",
        explanation: "Instance (non-local) primitive fields are initialized to their 'zero' equivalent. For numerical types, this is 0. For `long`, it is $0L$.",
        answers: [
            { text: "0 (integer 0)", correct: false },
            { text: "null", correct: false },
            { text: "0L (long zero)", correct: true },
            { text: "The field must be explicitly initialized.", correct: false },
        ]
    },
    {
        question: "Which of these is **not** a legal way to declare and initialize a local `double` variable?",
        explanation: "Literal numbers containing a decimal point are assumed to be `double` by default. Assigning a `float` literal (suffixed with `f`) to a `double` is widening and legal, but assigning an `int` literal (30) to a `double` is also widening and legal. $100d$ is redundant but legal. The only error is in option D, which is a `float` literal being assigned to a `double` variable without casting.",
        answers: [
            { text: "double d1 = 10.0;", correct: false },
            { text: "double d2 = 5f;", correct: false },
            { text: "double d3 = 3.14F;", correct: false }, // F is okay here, it widens to double
            { text: "double d4 = 100D;", correct: false },
        ]
    },
    {
        question: "What is the result of multiplying two `int` variables whose product exceeds `Integer.MAX_VALUE`?",
        explanation: "Integer arithmetic in Java does not throw an exception on overflow. The result simply **wraps around** (overflows) and produces an incorrect signed result. The operation itself remains as an `int` multiplication.",
        answers: [
            { text: "A `java.lang.ArithmeticException` is thrown.", correct: false },
            { text: "The result is automatically promoted to `long`.", correct: false },
            { text: "The result wraps around (overflows) and yields a negative number.", correct: true },
            { text: "The operation produces `Infinity`.", correct: false },
        ]
    },
    {
        question: "When initializing a `boolean` local variable, which value is not permitted?",
        explanation: "In Java, unlike some other C-derived languages, `boolean` can only be `true` or `false`. Integer values like 0 or 1 cannot be implicitly assigned to a `boolean` variable; this results in a compile-time error.",
        answers: [
            { text: "true", correct: false },
            { text: "false", correct: false },
            { text: "0 (zero)", correct: true },
            { text: "The result of a comparison (e.g., 5 > 3)", correct: false },
        ]
    },
    {
        question: "If a local variable is declared `final`, how does this affect its memory storage (Stack vs. Heap)?",
        explanation: "The `final` keyword prevents reassignment but does not dictate where the variable is stored. Local variables are always stored on the Stack, regardless of whether they are `final` or not.",
        answers: [
            { text: "It moves from the Stack to the Heap.", correct: false },
            { text: "It is guaranteed to be stored on the Stack, same as non-final local variables.", correct: true },
            { text: "It moves from the Stack to the Constant Pool.", correct: false },
            { text: "It is stored in the Method Area.", correct: false },
        ]
    },
    {
        question: "Which of the following is true about octal and hexadecimal literals in Java?",
        explanation: "Octal numbers are prefixed with `0` (zero). Hexadecimal numbers are prefixed with `0x` or `0X`. Both can be used to initialize any integer type (`byte`, `short`, `int`, `long`).",
        answers: [
            { text: "Octal literals must be cast to `byte`.", correct: false },
            { text: "Hexadecimal literals can only be used with `long`.", correct: false },
            { text: "Octal is prefixed by `0`; Hexadecimal is prefixed by `0x`.", correct: true },
            { text: "Binary literals require explicit casting to `int`.", correct: false },
        ]
    },

    // --- II. Primitive vs. Object Reference (Q16-Q25) ---
    {
        question: "Compare and contrast the effect of the `==` operator on two primitive `int` variables vs. two `Integer` object reference variables.",
        explanation: "For primitives, `==` checks value equality. For objects, `==` checks **reference equality** (if they point to the same object in memory). ",
        answers: [
            { text: "Primitives: checks value; Objects: checks value.", correct: false },
            { text: "Primitives: checks reference; Objects: checks reference.", correct: false },
            { text: "Primitives: checks value; Objects: checks reference.", correct: true },
            { text: "Primitives: checks reference; Objects: checks value.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet and why?",
        explanation: "The method `changeValue` receives a copy of the primitive `x` (pass-by-value). Changing the copy inside the method has no effect on the original `x` in the `main` method.",
        answers: [
            { text: "20", correct: false },
            { text: "10", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "java.lang.NullPointerException", correct: false },
        ],
        codeSnippet: "public static void changeValue(int x) { x = 20; }\n// In main:\nint x = 10;\nchangeValue(x);\nSystem.out.println(x);"
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "The method receives a copy of the **reference** `arr` (pass-by-value of the reference). Both the original and the method's copy point to the same array object on the Heap. The change to the array element is persistent.",
        answers: [
            { text: "1", correct: false },
            { text: "5", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "0", correct: false },
        ],
        codeSnippet: "public static void changeArray(int[] arr) { arr[0] = 5; }\n// In main:\nint[] arr = {1, 2};\nchangeArray(arr);\nSystem.out.println(arr[0]);"
    },
    {
        question: "If a method receives an object reference and reassigns that reference to a new object, what happens to the original object held by the caller?",
        explanation: "Since the method receives a copy of the reference (pass-by-value), reassigning that copy to a *new object* inside the method does not affect the original reference variable held by the caller. The original caller still holds the reference to the original object.",
        answers: [
            { text: "The original object becomes unreachable and eligible for GC.", correct: false },
            { text: "The original reference held by the caller is updated to the new object.", correct: false },
            { text: "The original reference held by the caller remains unchanged.", correct: true },
            { text: "A runtime exception is thrown for invalid reassignment.", correct: false },
        ]
    },
    {
        question: "What is the state of an object reference variable that is declared but not initialized inside a method?",
        explanation: "Local variables, regardless of type (primitive or reference), must be explicitly initialized before use. An uninitialized local reference variable will result in a **compile-time error** if an attempt is made to read from it.",
        answers: [
            { text: "It defaults to `null`.", correct: false },
            { text: "It defaults to the zero-equivalent of its type.", correct: false },
            { text: "It results in a compile-time error if used before initialization.", correct: true },
            { text: "It results in a `NullPointerException` at runtime.", correct: false },
        ]
    },
    {
        question: "Explain why `String` objects are often treated differently than other object references in terms of memory and equality checks.",
        explanation: "String literals are managed by the String Pool, a special area in the Heap, promoting reuse. Due to this interning and its immutability, special care is needed when checking equality (`.equals()` vs `==`).",
        answers: [
            { text: "They are primitives, not objects.", correct: false },
            { text: "They are mutable and stored on the Stack.", correct: false },
            { text: "They are immutable, managed by the String Pool, and require `.equals()` for content comparison.", correct: true },
            { text: "They are automatically cast to `char[]`.", correct: false },
        ]
    },
    {
        question: "Which of the following best describes **coercion** in the context of primitive data types?",
        explanation: "Coercion is the automatic, implicit type conversion that happens during expression evaluation, primarily promoting smaller types to larger types (widening) before arithmetic operations.",
        answers: [
            { text: "Explicitly casting a `double` to an `int`.", correct: false },
            { text: "The automatic, implicit widening of a type (e.g., `int` to `double`) during expression evaluation.", correct: true },
            { text: "A runtime error when two incompatible types are compared.", correct: false },
            { text: "The process of Boxing a primitive into a Wrapper class.", correct: false },
        ]
    },
    {
        question: "Debugging: Why does a `NullPointerException` occur if you try to call a method on an object reference field that was never explicitly initialized in a class?",
        explanation: "Uninitialized instance fields (including object references) default to `null`. Attempting to call an instance method on a `null` reference (which points to no object) results in a `NullPointerException` (NPE).",
        answers: [
            { text: "The field was initialized to an empty object.", correct: false },
            { text: "The field defaults to `null`, and you cannot call methods on a `null` reference.", correct: true },
            { text: "The method is not accessible due to access control.", correct: false },
            { text: "It's a compile-time error, not a runtime error.", correct: false },
        ]
    },
    {
        question: "If two object references are compared using `==`, and they evaluate to `true`, what can you definitively conclude about the objects?",
        explanation: "If `ref1 == ref2` is true, they must point to the same single object instance in memory. This means that manipulating the object via `ref1` will affect the state seen via `ref2`.",
        answers: [
            { text: "They are instances of the same class, but their content might differ.", correct: false },
            { text: "Their field values are equal (content equality).", correct: false },
            { text: "They point to the exact same object in memory.", correct: true },
            { text: "They are always eligible for Garbage Collection.", correct: false },
        ]
    },
    {
        question: "When initializing an array of object references (e.g., `Car[] cars = new Car[10];`), what is the initial value of each element in the array?",
        explanation: "Array elements, whether primitives or references, are automatically initialized upon creation. Since `Car` is a reference type, each element defaults to `null` until a new `Car` object is explicitly assigned to it.",
        answers: [
            { text: "An empty `Car` object.", correct: false },
            { text: "The zero-equivalent of the `Car` type.", correct: false },
            { text: "null", correct: true },
            { text: "A `RuntimeException` is thrown until objects are created.", correct: false },
        ]
    },

    // --- III. Reading and Writing to Object Fields (Q26-Q35) ---
    {
        question: "Debugging: Given a `private` instance variable `int count;`, how must a subclass in the same package read its value?",
        explanation: "Private fields are accessible only within the class they are defined in. They cannot be accessed directly by subclasses, even within the same package. Access must be through a public or protected accessor (getter) method defined in the parent class.",
        answers: [
            { text: "Directly, since it's in the same package.", correct: false },
            { text: "Using the `super.count` keyword.", correct: false },
            { text: "Through a public or protected accessor method (getter).", correct: true },
            { text: "Only by declaring the variable as `protected`.", correct: false },
        ]
    },
    {
        question: "What is the difference between writing to a `static` field and writing to a non-`static` (instance) field?",
        explanation: "Static fields belong to the class and are shared by all instances, so writing to it changes the value for everyone. Instance fields belong to a specific object, so writing to it only affects that object's state.",
        answers: [
            { text: "Static: requires `new` keyword; Instance: requires `this` keyword.", correct: false },
            { text: "Static: affects only the current object; Instance: affects all objects.", correct: false },
            { text: "Static: affects all objects (class-level); Instance: affects only one object.", correct: true },
            { text: "Static: stored on Stack; Instance: stored on Heap.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "The `setCount(5)` method modifies the instance field `count` of the object `obj1`. The `obj2` object has its own separate instance field `count`, which remains at the default value of 0.",
        answers: [
            { text: "5 5", correct: false },
            { text: "0 5", correct: false },
            { text: "5 0", correct: true },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "class A { int count; public void setCount(int c) { this.count = c; } }\n// In main:\nA obj1 = new A(); A obj2 = new A();\nobj1.setCount(5);\nSystem.out.println(obj1.count + \" \" + obj2.count);"
    },
    {
        question: "If a class defines an instance field as `final`, when must that field be initialized?",
        explanation: "A `final` instance field must be initialized exactly once. This can be done either at the time of declaration, inside an instance initializer block, or inside the class constructor.",
        answers: [
            { text: "At declaration only.", correct: false },
            { text: "In every method that modifies it.", correct: false },
            { text: "At declaration, in an instance initializer block, or in the constructor.", correct: true },
            { text: "It is initialized automatically by the JVM.", correct: false },
        ]
    },
    {
        question: "Which keyword is used inside an instance method to access a field that has been **shadowed** by a local method variable?",
        explanation: "When a local variable has the same name as an instance field, the local variable takes precedence (shadowing). To access the instance field, you must explicitly use the `this` keyword.",
        answers: [
            { text: "super", correct: false },
            { text: "static", correct: false },
            { text: "this", correct: true },
            { text: "final", correct: false },
        ]
    },
    {
        question: "Debugging: Why can a `static` method not directly access a non-`static` instance field?",
        explanation: "Static members belong to the class, which exists without any objects. Instance fields belong to a specific object. A static method has no guarantee that an object exists to provide the instance field it is trying to access.",
        answers: [
            { text: "Static methods cannot access the Heap.", correct: false },
            { text: "Instance fields are private by default.", correct: false },
            { text: "Static methods execute before any objects are created, thus no instance exists.", correct: true },
            { text: "Only `final` fields can be accessed by static methods.", correct: false },
        ]
    },
    {
        question: "What is the primary risk associated with directly exposing public instance fields (violating encapsulation)?",
        explanation: "Directly exposing fields allows external code to change the object's state arbitrarily, bypassing any validation or business logic that should be enforced by setter methods, leading to an **unpredictable or invalid state**.",
        answers: [
            { text: "The object will be automatically Garbage Collected.", correct: false },
            { text: "The program will run slower due to excessive I/O.", correct: false },
            { text: "It bypasses validation logic, allowing the object to enter an invalid state.", correct: true },
            { text: "It prevents the class from being inherited.", correct: false },
        ]
    },
    {
        question: "If a field is declared `public final`, what is the benefit of defining a corresponding **getter** method?",
        explanation: "While the field's value cannot change (`final`), a getter method allows for decoupling and future flexibility, such as adding logging or calculating a derived value without changing the public interface (field name).",
        answers: [
            { text: "To allow the field's value to be changed externally.", correct: false },
            { text: "The getter allows logging, future derived calculation, and better API evolution.", correct: true },
            { text: "It is required for object serialization.", correct: false },
            { text: "It forces the compiler to inline the field access.", correct: false },
        ]
    },
    {
        question: "Consider an object `obj` with a field `List<String> items`. When you call `obj.getItems().clear()`, what is the risk, even if `getItems()` returns the field?",
        explanation: "If `getItems()` returns a direct reference to the internal `List`, external code can use that reference to modify (mutate) the internal state of the object (`items.clear()`), violating encapsulation.",
        answers: [
            { text: "The `obj` reference is dereferenced and eligible for GC.", correct: false },
            { text: "The internal state of `obj` is mutated, violating encapsulation.", correct: true },
            { text: "A `NullPointerException` will always occur.", correct: false },
            { text: "A `java.lang.SecurityException` is thrown.", correct: false },
        ]
    },
    {
        question: "What happens when you use the `this` keyword inside a static method?",
        explanation: "The `this` keyword refers to the current object instance. Static methods belong to the class and execute without an object instance. Therefore, using `this` inside a static method results in a **compile-time error**.",
        answers: [
            { text: "It refers to the class definition.", correct: false },
            { text: "It refers to the static block.", correct: false },
            { text: "It results in a compile-time error.", correct: true },
            { text: "It refers to the calling thread.", correct: false },
        ]
    },

    // --- IV. Object Lifecycle and Garbage Collection (Q36-Q45) ---
    {
        question: "Which of the following events makes an object **eligible** for Garbage Collection (GC)?",
        explanation: "An object is eligible for GC when it is no longer reachable from any 'garbage collection root' (e.g., the stack of any running thread, static fields, JNI references). Dereference by reassignment is the most common way to make it unreachable.",
        answers: [
            { text: "Calling the `finalize()` method.", correct: false },
            { text: "Explicitly setting all references to the object to `null` (dereferencing).", correct: true },
            { text: "When the method in which the object was created returns.", correct: false },
            { text: "Immediately after the `new` keyword executes.", correct: false },
        ]
    },
    {
        question: "What is the key difference between **dereference by reassignment** and **dereference by scope exit**?",
        explanation: "Reassignment (`obj = null`) makes the object eligible for GC when executed. Scope exit (method returns) makes the local references on the Stack disappear, also making the object eligible.",
        answers: [
            { text: "Reassignment affects instance fields; Scope exit affects static fields.", correct: false },
            { text: "Reassignment happens explicitly; Scope exit happens implicitly when a method returns.", correct: true },
            { text: "Scope exit guarantees immediate GC; Reassignment does not.", correct: false },
            { text: "There is no difference.", correct: false },
        ]
    },
    {
        question: "Output Prediction: How many objects are eligible for Garbage Collection after the third line of code executes?",
        explanation: "Line 1: `s1` points to Object A. Line 2: `s2` points to Object B. Line 3: `s1` is reassigned to point to Object B. Object A now has no references pointing to it, making **1** object (Object A) eligible for GC.",
        answers: [
            { text: "0", correct: false },
            { text: "1", correct: true },
            { text: "2", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "Object s1 = new Object();\nObject s2 = new Object();\ns1 = s2;"
    },
    {
        question: "Which method is called by the Garbage Collector *before* it destroys an object, but provides no guarantee of execution?",
        explanation: "The `finalize()` method (now deprecated in newer Java versions and replaced by cleaners) is invoked by the GC on an object that it determines is no longer reachable. Its execution is non-deterministic and should not be relied upon for crucial cleanup.",
        answers: [
            { text: "clean()", correct: false },
            { text: "destroy()", correct: false },
            { text: "recycle()", correct: false },
            { text: "finalize()", correct: true },
        ]
    },
    {
        question: "What is the only guaranteed action you can take to prompt the JVM to run the Garbage Collector?",
        explanation: "There is **no guaranteed** way. Calling `System.gc()` is merely a hint to the JVM. The JVM decides when to actually run the GC based on its own heuristics and available memory.",
        answers: [
            { text: "Call `System.gc()`.", correct: false },
            { text: "Set all references to `null`.", correct: false },
            { text: "There is no guaranteed action; `System.gc()` is only a suggestion.", correct: true },
            { text: "Throw a `java.lang.OutOfMemoryError`.", correct: false },
        ]
    },
    {
        question: "Describe the state of an object immediately after the `new` keyword executes but **before** the constructor finishes.",
        explanation: "The `new` keyword allocates memory for the object on the Heap, and its instance fields are initialized to their default values (e.g., 0, `false`, `null`). The constructor then executes to override these defaults.",
        answers: [
            { text: "The object's memory is allocated, and fields are set to default values.", correct: true },
            { text: "The object is eligible for GC.", correct: false },
            { text: "The object is fully initialized and usable.", correct: false },
            { text: "A `NullPointerException` occurs.", correct: false },
        ]
    },
    {
        question: "When does an object become eligible for GC in the case of a **circular dependency** (Object A references B, and Object B references A)?",
        explanation: "If both objects (A and B) are only referenced by each other, but neither is referenced by any GC root (i.e., they are part of an isolated island), the entire cycle becomes eligible for collection.",
        answers: [
            { text: "Only if a `StackOverflowError` is thrown.", correct: false },
            { text: "Never; circular dependencies cannot be garbage collected.", correct: false },
            { text: "When the cycle is no longer referenced by a GC root (such as a local variable).", correct: true },
            { text: "Immediately after the last object in the cycle is created.", correct: false },
        ]
    },
    {
        question: "Which type of reference variable is not considered a GC Root?",
        explanation: "Local variables on the Stack, static variables, and thread references are GC roots. Instance fields, however, are part of objects on the Heap. The object must be reachable from a root; the instance field itself is not a root.",
        answers: [
            { text: "Local variables on the Stack.", correct: false },
            { text: "Static fields of a class.", correct: false },
            { text: "Instance fields of an object.", correct: true },
            { text: "A reference held by the current executing thread.", correct: false },
        ]
    },
    {
        question: "Output Prediction: How many objects are created in the Heap by the following two lines of code?",
        explanation: "Line 1 creates one String object and places the literal \"hello\" in the String Pool. Line 2 uses `new`, forcing the creation of a *new* String object on the Heap, even though \"hello\" is already pooled. Total: 2 distinct objects.",
        answers: [
            { text: "1", correct: false },
            { text: "2", correct: true },
            { text: "3", correct: false },
            { text: "0", correct: false },
        ],
        codeSnippet: "String s1 = \"hello\";\nString s2 = new String(\"hello\");"
    },
    {
        question: "What is the primary implication of an object's immutability regarding its lifecycle and thread safety?",
        explanation: "An immutable object's state (fields) cannot be changed after creation. This guarantees that its state remains consistent across multiple threads, making it inherently thread-safe without requiring external synchronization.",
        answers: [
            { text: "It allows the object to be safely modified by multiple threads without synchronization.", correct: false },
            { text: "It is automatically eligible for GC immediately after creation.", correct: false },
            { text: "Its state cannot change after construction, making it inherently thread-safe.", correct: true },
            { text: "It prevents the use of the `new` keyword.", correct: false },
        ]
    },

    // --- V. Wrapper Classes and Autoboxing (Q46-Q50) ---
    {
        question: "Output Prediction: What is the output of the following comparison, and why?",
        explanation: "Autoboxing of `Integer` objects uses a cache for values between -128 and 127. Since 100 is cached, `i1` and `i2` point to the *same* cached object, making `i1 == i2` evaluate to `true`.",
        answers: [
            { text: "false", correct: false },
            { text: "true", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "java.lang.ArithmeticException", correct: false },
        ],
        codeSnippet: "Integer i1 = 100;\nInteger i2 = 100;\nSystem.out.println(i1 == i2);"
    },
    {
        question: "Output Prediction: What is the output of the following comparison?",
        explanation: "Since 200 is outside the `Integer` cache range (-128 to 127), the JVM creates two distinct objects on the Heap. The `==` operator checks reference equality, which is `false` because they are two different objects.",
        answers: [
            { text: "true", correct: false },
            { text: "false", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "100", correct: false },
        ],
        codeSnippet: "Integer i3 = 200;\nInteger i4 = 200;\nSystem.out.println(i3 == i4);"
    },
    {
        question: "Debugging: Why does the following code snippet result in a `NullPointerException`?",
        explanation: "Autoboxing/Unboxing: `b` is an `Integer` object reference holding `null`. When comparing `b` with the primitive `true` using `==`, the JVM attempts to unbox the `Integer` (call `b.booleanValue()`), which throws an NPE because `b` is `null`.",
        answers: [
            { text: "The primitive `boolean` cannot be compared to the object `Boolean`.", correct: false },
            { text: "The JVM attempts to unbox the `null` reference, causing a `NullPointerException`.", correct: true },
            { text: "It is a compile-time error due to incompatible types.", correct: false },
            { text: "The comparison operator `==` is not valid for `Boolean`.", correct: false },
        ],
        codeSnippet: "Boolean b = null;\nSystem.out.println(b == true);"
    },
    {
        question: "Which process converts a primitive type (e.g., `int`) into its corresponding Wrapper class object (e.g., `Integer`) automatically?",
        explanation: "Autoboxing is the automatic conversion performed by the compiler from a primitive type to its corresponding Wrapper class.",
        answers: [
            { text: "Unboxing", correct: false },
            { text: "Widening", correct: false },
            { text: "Autoboxing", correct: true },
            { text: "Casting", correct: false },
        ]
    },
    {
        question: "Debugging: What is the primary difference in the result of `Double.parseDouble(\"1.0\")` vs `new Double(\"1.0\")` (pre-Java 9)?",
        explanation: "`parseDouble` returns the primitive `double` value (no object overhead). `new Double()` creates a new `Double` object reference on the Heap.",
        answers: [
            { text: "One throws an exception, the other does not.", correct: false },
            { text: "One returns the primitive `double` value, the other returns a `Double` object reference.", correct: true },
            { text: "One uses a cache, the other does not.", correct: false },
            { text: "There is no functional difference.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the value of `result` after execution, considering operator precedence?",
        explanation: "Unary operators (`++`) have higher precedence than the assignment operator (`=`). `a` is pre-incremented to 11. Then the assignment occurs, setting `result` to 11. Finally, `a` is post-incremented to 12. The output is 11.",
        answers: [
            { text: "10", correct: false, rationale: "Incorrect, the pre-increment happens before assignment." },
            { text: "12", correct: false, rationale: "Incorrect, the post-increment happens after the assignment to 'result'." },
            { text: "11", correct: true, rationale: "The pre-increment operator `++a` is evaluated first, updating 'a' to 11, and that value is assigned to 'result'." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, the syntax is valid." },
        ],
        codeSnippet: "int a = 10;\nint result = ++a + a++;"
    },
    {
        question: "Output Prediction: What value is printed by this compound assignment operation?",
        explanation: "The compound operator `+=` first evaluates `x + y`, which is $10 + 20 = 30$. It then casts the result back to the type of `x` (byte) implicitly. Since 30 is within the byte range, the result is 30.",
        answers: [
            { text: "30", correct: true, rationale: "Compound assignment operators implicitly cast the result of the operation back to the original variable's type, which is `byte`." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, compound assignments like `+=` perform an implicit cast, avoiding a compile error." },
            { text: "10", correct: false, rationale: "Incorrect, the addition occurs." },
            { text: "Runtime Error", correct: false, rationale: "Incorrect, the value 30 is safely within the `byte` range." },
        ],
        codeSnippet: "byte x = 10;\nint y = 20;\nx += y;\nSystem.out.println(x);"
    },
    {
        question: "Short-Circuiting: What is the final value of `a` after the following code executes?",
        explanation: "The `&&` operator short-circuits. The first part `a > 10` is false ($5 > 10$ is false). Therefore, the second part, `++a == 6`, is never evaluated, and `a` remains 5.",
        answers: [
            { text: "5", correct: true, rationale: "Due to short-circuit evaluation of `&&`, the right-hand operand (`++a == 6`) is never evaluated because the left-hand side is false." },
            { text: "6", correct: false, rationale: "Incorrect, `++a` is not executed." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, the syntax is correct." },
            { text: "11", correct: false, rationale: "Incorrect, related to the `||` operator's short-circuiting logic." },
        ],
        codeSnippet: "int a = 5;\nboolean b = (a > 10 && ++a == 6);\nSystem.out.println(a);"
    },
    {
        question: "Bitwise Operations: What is the result of the bitwise right shift operation `>>`?",
        explanation: "In binary: $10 (int)$ is `...00001010`. Right shifting by 1 position: `...00000101`. This is equivalent to dividing by 2 and dropping the fractional part, resulting in 5.",
        answers: [
            { text: "20", correct: false, rationale: "Incorrect, 20 would be a left shift (`<<`)." },
            { text: "5", correct: true, rationale: "The right shift operator `>>` is equivalent to integer division by powers of two; $10 / 2 = 5$." },
            { text: "0", correct: false, rationale: "Incorrect, this would be a large shift." },
            { text: "-5", correct: false, rationale: "Incorrect, the sign is preserved for `>>` but the initial number is positive." },
        ],
        codeSnippet: "int x = 10;\nSystem.out.println(x >> 1);"
    },
    {
        question: "Precedence: What is the output of the following expression?",
        explanation: "Order of operations: 1. Multiplication (`5 * 2 = 10`). 2. Addition and Subtraction (left to right): $10 + 10 = 20$. 3. $20 - 1 = 19$.",
        answers: [
            { text: "10", correct: false, rationale: "Incorrect, this would result if addition was ignored." },
            { text: "19", correct: true, rationale: "Multiplication is performed first ($5 * 2 = 10$), followed by addition and subtraction from left to right: $10 + 10 - 1 = 19$." },
            { text: "15", correct: false, rationale: "Incorrect, this assumes incorrect grouping." },
            { text: "20", correct: false, rationale: "Incorrect, the subtraction is missed." },
        ],
        codeSnippet: "System.out.println(10 + 5 * 2 - 1);"
    },
    {
        question: "Unary Operators: What are the final values of `x` and `y`?",
        explanation: "`x` is post-decremented, so `y` is assigned 10. *Then* `x` becomes 9. Output is $9 \ 10$.",
        answers: [
            { text: "10 10", correct: false, rationale: "Incorrect, `x` is decremented eventually." },
            { text: "9 9", correct: false, rationale: "Incorrect, `y` is assigned the value before the decrement." },
            { text: "9 10", correct: true, rationale: "The value of `x` (10) is assigned to `y` first, and then `x` is decremented to 9." },
            { text: "11 10", correct: false, rationale: "Incorrect, the operator is decrement." },
        ],
        codeSnippet: "int x = 10;\nint y = x--;\nSystem.out.println(x + \" \" + y);"
    },
    {
        question: "Integer Division and Modulo: What is the result of the two operations?",
        explanation: "Integer division: $10 / 3 = 3$ (fraction dropped). Modulo: $10 \ \% \ 3 = 1$ (remainder). Result is $3 \ 1$.",
        answers: [
            { text: "3 1", correct: true, rationale: "Integer division $10/3$ results in 3, and the modulo operator $10\%3$ results in the remainder, 1." },
            { text: "3.33 1", correct: false, rationale: "Incorrect, integer division drops the fractional part." },
            { text: "3 0", correct: false, rationale: "Incorrect, the remainder is 1." },
            { text: "3 3", correct: false, rationale: "Incorrect, the second operation is modulo." },
        ],
        codeSnippet: "System.out.println(10 / 3 + \" \" + 10 % 3);"
    },
    {
        question: "Precedence with Parentheses: What is the value of `result`?",
        explanation: "Parentheses first: $(2+3)$ is 5. Then multiplication: $5 * 4 = 20$. Then addition: $10 + 20 = 30$.",
        answers: [
            { text: "32", correct: false, rationale: "Incorrect, this ignores the parentheses." },
            { text: "30", correct: true, rationale: "Parentheses are evaluated first ($2+3=5$), then multiplication ($5 \times 4 = 20$), and finally addition ($10+20=30$)." },
            { text: "22", correct: false, rationale: "Incorrect, this would be $10+2 \times 4 + 3$." },
            { text: "40", correct: false, rationale: "Incorrect, related to a misunderstanding of precedence." },
        ],
        codeSnippet: "int result = 10 + (2 + 3) * 4;\nSystem.out.println(result);"
    },
    {
        question: "Bitwise Operators: What is the result of the bitwise AND operation?",
        explanation: "Binary: $5$ is `0101`. $9$ is `1001`. $0101 \ \& \ 1001 = 0001$. Binary `0001` is $1$.",
        answers: [
            { text: "13", correct: false, rationale: "Incorrect, 13 is the result of the OR operator (`|`)." },
            { text: "0", correct: false, rationale: "Incorrect, the result is non-zero." },
            { text: "1", correct: true, rationale: "In binary, $5 (0101) \ \& \ 9 (1001)$ results in $0001$, which is 1." },
            { text: "9", correct: false, rationale: "Incorrect, the result of XOR is $1100$ (12)." },
        ],
        codeSnippet: "System.out.println(5 & 9);"
    },
    {
        question: "Precedence and Type Promotion: What is the final value of `d`?",
        explanation: "The addition $3 + 4$ (int) occurs first, resulting in $7$. The multiplication $7 * 5.0$ (int * double) promotes $7$ to double, resulting in $35.0$.",
        answers: [
            { text: "35.0", correct: true, rationale: "The addition in parentheses is performed first, then the multiplication with the double literal promotes the result to a `double`." },
            { text: "35", correct: false, rationale: "Incorrect, the result is a double due to `5.0`." },
            { text: "23.0", correct: false, rationale: "Incorrect, this would result from $3 + 4 * 5.0$." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, the syntax is valid." },
        ],
        codeSnippet: "double d = (3 + 4) * 5.0;\nSystem.out.println(d);"
    },
    {
        question: "Logical Operator: What is the final value of `b` and why?",
        explanation: "The `|` (non-short-circuiting OR) operator evaluates both sides. $false \ | \ false$ is $false$. Both `++x` and `++y` are executed, resulting in $x=11$ and $y=11$.",
        answers: [
            { text: "x=10, y=10, b=false", correct: false, rationale: "Incorrect, the increments occur." },
            { text: "x=11, y=10, b=true", correct: false, rationale: "Incorrect, the `|` operator is non-short-circuiting." },
            { text: "x=11, y=11, b=false", correct: true, rationale: "The non-short-circuit OR operator (`|`) evaluates both sides, incrementing both `x` and `y`, and the final boolean result is false." },
            { text: "x=10, y=11, b=true", correct: false, rationale: "Incorrect, the result of the OR operation is false." },
        ],
        codeSnippet: "int x = 10, y = 10;\nboolean b = (x++ > 10 | ++y < 10);\nSystem.out.println(\"x=\" + x + \", y=\" + y + \", b=\" + b);"
    },
    {
        question: "Unary Operators: What is the value of `result`?",
        explanation: "1. `x--` is 5 (x becomes 4). 2. `++x` is 5 (x becomes 5). 3. `x` is 5. Result: $5 + 5 - 5 = 5$.",
        answers: [
            { text: "4", correct: false, rationale: "Incorrect, the post-decrement is evaluated before the sum is calculated." },
            { text: "5", correct: true, rationale: "The expression evaluates to $5 + 5 - 5 = 5$, with the final value of `x` being 5." },
            { text: "6", correct: false, rationale: "Incorrect, the value of x is 5 at the end." },
            { text: "15", correct: false, rationale: "Incorrect, only one variable is used." },
        ],
        codeSnippet: "int x = 5;\nint result = x-- + ++x - x;\nSystem.out.println(result);"
    },
    {
        question: "Assignment Operators: Which statement is **true** about the `instanceof` operator?",
        explanation: "`instanceof` is a relational operator that checks if an object is an instance of a particular class, interface, or array type, and it returns a boolean result.",
        answers: [
            { text: "It is an assignment operator.", correct: false, rationale: "Incorrect, it is a relational operator." },
            { text: "It returns an integer value.", correct: false, rationale: "Incorrect, it returns a boolean value." },
            { text: "It is used to check if an object is of a particular type.", correct: true, rationale: "The `instanceof` operator is used to test whether an object is an instance of a specified type (class, interface, or array)." },
            { text: "It can only be used on primitive types.", correct: false, rationale: "Incorrect, it can only be used on reference types." },
        ]
    },
    {
        question: "Bitwise Operators: What is the result of the bitwise complement operator (`~`) on the integer 5?",
        explanation: "Integer 5 is `0...0101`. Bitwise complement flips all bits to `1...1010`. Since Java uses two's complement, `~x` is equivalent to $-(x+1)$. Thus, $-(5+1) = -6$.",
        answers: [
            { text: "-5", correct: false, rationale: "Incorrect, this would be the sign inversion operator (`-x`)." },
            { text: "1", correct: false, rationale: "Incorrect, related to the XOR operator." },
            { text: "-6", correct: true, rationale: "The bitwise complement operator (`~x`) is equivalent to $-(x+1)$ due to two's complement representation of negative numbers." },
            { text: "250", correct: false, rationale: "Incorrect, related to unsigned operations." },
        ],
        codeSnippet: "System.out.println(~5);"
    },
    {
        question: "Short-Circuiting: If `methodA()` returns `false`, will `methodB()` be executed?",
        explanation: "The `||` (short-circuit OR) operator stops evaluation as soon as the result can be determined. If the first operand (`methodA()`) is false, the second operand (`methodB()`) *must* be evaluated to determine the overall result, so it is executed.",
        answers: [
            { text: "No, because the OR operation is not needed.", correct: false, rationale: "Incorrect, the OR operation must evaluate both sides if the first is false." },
            { text: "Yes, because the overall result of the OR is still undetermined.", correct: true, rationale: "In an OR operation (`||`), if the first operand is false, the second operand must be evaluated to see if the overall expression is true." },
            { text: "Only if `methodA()` throws an exception.", correct: false, rationale: "Incorrect, exceptions are unrelated to short-circuiting logic." },
            { text: "Only if the expression is enclosed in parentheses.", correct: false, rationale: "Incorrect, parentheses affect precedence, not short-circuiting behavior." },
        ],
        codeSnippet: "boolean result = methodA() || methodB();"
    },

    // --- II. String and Object Equality (Q16-Q25) ---
    {
        question: "Output Prediction: What is the output of the two equality checks?",
        explanation: "`s1` and `s2` point to the *same* object in the String Pool (`==` is true). `s3` is created using `new`, forcing a *new* object on the Heap, so `s1 == s3` is false (different references), but `s1.equals(s3)` is true (same content).",
        answers: [
            { text: "true\nfalse", correct: false, rationale: "Incorrect, the `equals()` method checks content, which is the same." },
            { text: "false\ntrue", correct: false, rationale: "Incorrect, `s1` and `s2` are pooled and thus the same reference." },
            { text: "true\ntrue", correct: false, rationale: "Incorrect, `s1` and `s3` are different object references." },
            { text: "true\nfalse", correct: true, rationale: "s1 == s2 is true due to string pooling. s1 == s3 is false because `new String()` forces a new object reference on the heap." },
        ],
        codeSnippet: "String s1 = \"hello\";\nString s2 = \"hello\";\nString s3 = new String(\"hello\");\nSystem.out.println(s1 == s2);\nSystem.out.println(s1 == s3);"
    },
    {
        question: "Which of the following creates a new String object **outside** of the String Constant Pool (SCP)?",
        explanation: "Using `new String()` explicitly bypasses the String Pool mechanism and creates a new object on the general Heap. The literal `\"text\"` will still be pooled, but the object referenced by the variable is the one created via `new`.",
        answers: [
            { text: "`String s = \"test\";`", correct: false, rationale: "Incorrect, this creates a literal string which is placed in the String Pool." },
            { text: "`String s = \"a\" + \"b\";`", correct: false, rationale: "Incorrect, compile-time constants are concatenated and then pooled." },
            { text: "`String s = new String(\"test\");`", correct: true, rationale: "The `new String()` constructor explicitly forces the creation of a new object on the heap, outside the String Pool." },
            { text: "`String s = \"t\".concat(\"est\");`", correct: false, rationale: "Incorrect, the result of `.concat()` often reuses the pool." },
        ]
    },
    {
        question: "Output Prediction: What is the result of the `==` comparison between these two `Integer` objects?",
        explanation: "Autoboxed `Integer` objects cache values between -128 and 127. Since 10 is within this range, `i1` and `i2` both point to the *same* cached object, so `==` is true.",
        answers: [
            { text: "false", correct: false, rationale: "Incorrect, values within the cache range [-128, 127] reuse the same object reference." },
            { text: "true", correct: true, rationale: "Autoboxed `Integer` values between -128 and 127 are cached, meaning `i1` and `i2` reference the same object instance." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, autoboxing is valid." },
            { text: "Throws Exception", correct: false, rationale: "Incorrect, no exception is thrown." },
        ],
        codeSnippet: "Integer i1 = 10;\nInteger i2 = 10;\nSystem.out.println(i1 == i2);"
    },
    {
        question: "Output Prediction: What is the result of the `==` comparison if the value is changed to 200?",
        explanation: "200 is outside the `Integer` cache range (-128 to 127). Autoboxing creates two *separate* objects on the Heap, so `i1 == i2` checks two different references, resulting in `false`.",
        answers: [
            { text: "true", correct: false, rationale: "Incorrect, 200 is outside the Integer cache range." },
            { text: "false", correct: true, rationale: "The value 200 is outside the Integer object cache range, so autoboxing creates two distinct objects, and `==` returns false." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, autoboxing is valid." },
            { text: "200", correct: false, rationale: "Incorrect, the output is a boolean." },
        ],
        codeSnippet: "Integer i1 = 200;\nInteger i2 = 200;\nSystem.out.println(i1 == i2);"
    },
    {
        question: "What is the result of the `==` comparison between an `Integer` object and a primitive `int`?",
        explanation: "When a wrapper object is compared to a primitive using `==`, the wrapper object is *unboxed* to its primitive value for comparison. The comparison is $100 \ == \ 100$, which is `true`.",
        answers: [
            { text: "false, because one is an object and one is a primitive.", correct: false, rationale: "Incorrect, unboxing occurs automatically for the comparison." },
            { text: "true, because the object is unboxed to its primitive value for comparison.", correct: true, rationale: "When comparing a Wrapper object and a primitive type with `==`, the Wrapper object is automatically unboxed to its primitive value." },
            { text: "Compilation Error, due to type mismatch.", correct: false, rationale: "Incorrect, the compiler allows this due to unboxing." },
            { text: "java.lang.ClassCastException", correct: false, rationale: "Incorrect, no casting issue is present." },
        ],
        codeSnippet: "Integer i = 100;\nint p = 100;\nSystem.out.println(i == p);"
    },
    {
        question: "Why should the `equals()` method always be used instead of `==` for comparing two non-null `String` objects?",
        explanation: "The `==` operator only checks if two references point to the exact same memory location. The `equals()` method checks the actual character content of the strings, which is almost always the desired behavior.",
        answers: [
            { text: "`==` is deprecated for objects.", correct: false, rationale: "Incorrect, `==` is not deprecated for objects; it retains its function of comparing references." },
            { text: "`equals()` is faster than `==`.", correct: false, rationale: "Incorrect, `==` is faster but checks a different thing." },
            { text: "`equals()` checks the string content, while `==` checks if they are the same object reference.", correct: true, rationale: "The `equals()` method is guaranteed to check content equality, whereas `==` checks for reference equality (same object in memory)." },
            { text: "The `equals()` method prevents heap allocation.", correct: false, rationale: "Incorrect, object creation is independent of the comparison method." },
        ]
    },
    {
        question: "Output Prediction: What is the result of the following equality check?",
        explanation: "The String object `s.intern()` returns the canonical representation of the string from the String Pool. Since `s1` is also a literal, they reference the same pooled object, making `==` true.",
        answers: [
            { text: "false", correct: false, rationale: "Incorrect, `intern()` forces the string to reference the pooled instance." },
            { text: "true", correct: true, rationale: "`s.intern()` returns the object from the String Pool, which is the same object referenced by the literal `s1`." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, the syntax is valid." },
            { text: "NullPointerException", correct: false, rationale: "Incorrect, strings are not null." },
        ],
        codeSnippet: "String s1 = \"java\";\nString s = new String(\"java\");\nSystem.out.println(s1 == s.intern());"
    },
    {
        question: "Given a custom class `MyObject`, what is the default behavior of `obj1.equals(obj2)` if the `equals()` method is not overridden?",
        explanation: "If `equals()` is not overridden, the class inherits the implementation from `java.lang.Object`, which is identical to using the `==` operator: it checks for reference equality.",
        answers: [
            { text: "It performs a deep comparison of all field values.", correct: false, rationale: "Incorrect, this behavior must be explicitly implemented by overriding `equals()`." },
            { text: "It throws a `UnsupportedOperationException`.", correct: false, rationale: "Incorrect, it runs the `Object` class implementation." },
            { text: "It checks for reference equality (same behavior as `obj1 == obj2`).", correct: true, rationale: "The default implementation of `equals()` inherited from `Object` simply checks for reference equality (if both objects are the same instance)." },
            { text: "It always returns `true`.", correct: false, rationale: "Incorrect, it returns true only if the references are identical." },
        ]
    },
    {
        question: "Which code snippet demonstrates object **mutability** that affects equality testing?",
        explanation: "`StringBuilder` objects are mutable. Although `sb1.equals(sb2)` is false (as `equals()` is not overridden), changing the content of `sb1` does not create a new object, demonstrating mutability and the need to compare content carefully.",
        answers: [
            { text: "`String s = s + \"a\";`", correct: false, rationale: "Incorrect, this creates a new String object, it doesn't mutate the original." },
            { text: "`Integer i = 10; i = 20;`", correct: false, rationale: "Incorrect, Wrapper classes are immutable, this is reassignment." },
            { text: "`StringBuilder sb = new StringBuilder(\"a\"); sb.append(\"b\");`", correct: true, rationale: "`StringBuilder` is mutable; its content can be changed without creating a new object, which is a key property of mutability." },
            { text: "`int[] arr = {1, 2}; arr[0] = 5;`", correct: false, rationale: "Incorrect, arrays are mutable, but this doesn't directly relate to `String` or object equality concepts." },
        ]
    },
    {
        question: "Given a reference `Object obj = \"test\";`, what is the result of `obj.equals(\"TEST\")`?",
        explanation: "The `obj` variable holds a reference to a `String`. The `equals()` method of the `String` class performs a case-sensitive comparison. Since 'test' and 'TEST' have different cases, the result is `false`.",
        answers: [
            { text: "true, because String equality is case-insensitive by default.", correct: false, rationale: "Incorrect, `String.equals()` performs a case-sensitive comparison." },
            { text: "false, because String equality is case-sensitive.", correct: true, rationale: "The `String.equals()` method performs a case-sensitive comparison, so 'test' and 'TEST' are considered unequal." },
            { text: "Compilation Error, because `obj` is declared as `Object`.", correct: false, rationale: "Incorrect, the `String` class overrides `equals()`, which is called at runtime." },
            { text: "java.lang.ClassCastException", correct: false, rationale: "Incorrect, no casting issue is present." },
        ]
    },

    // --- III. If/Else and Ternary Constructs (Q26-Q40) ---
    {
        question: "Output Prediction: What value is assigned to `y` after execution?",
        explanation: "The conditions are checked top-down. $x < 10$ ($5 < 10$) is true, so the first `if` block executes, setting $y=5$. The outer `else` block is skipped entirely.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, the first `if` condition is met." },
            { text: "10", correct: false, rationale: "Incorrect, the second `if` is not part of an `else if` chain." },
            { text: "5", correct: true, rationale: "The first condition (`x < 10`) is true, so `y` is set to 5, and the entire `else` block (which contains the second `if/else`) is skipped." },
            { text: "15", correct: false, rationale: "Incorrect, this assumes the `else` block is always executed." },
        ],
        codeSnippet: "int x = 5;\nint y = 0;\nif (x < 10) {\n    y = 5;\n}\nelse if (x > 0) {\n    y = 10;\n}\nSystem.out.println(y);"
    },
    {
        question: "Ternary Operator: What is the output, and why is the result cast?",
        explanation: "The ternary operator uses type promotion. The two result types are `int` (5) and `double` (5.5). The entire expression is promoted to the largest type, `double`, resulting in $5.5$.",
        answers: [
            { text: "5", correct: false, rationale: "Incorrect, the result type is promoted to a double." },
            { text: "5.5", correct: true, rationale: "The ternary operator promotes the result type to the widest type among the two expressions, which is `double` due to the `5.5` literal." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, type promotion is handled automatically." },
            { text: "0.0", correct: false, rationale: "Incorrect, the condition is true." },
        ],
        codeSnippet: "double result = (10 > 5) ? 5 : 5.5;\nSystem.out.println(result);"
    },
    {
        question: "Debugging: What is the primary issue with this `if` statement construct?",
        explanation: "The semicolon (`;`) immediately after the `if` condition terminates the `if` block. The statement `a = 10;` is executed unconditionally, followed by the `else` block, which is now syntactically separated from the `if` and results in a compile error.",
        answers: [
            { text: "Missing curly braces around the `if` block.", correct: false, rationale: "Incorrect, single statements don't strictly need braces." },
            { text: "The semicolon after the `if` condition terminates the `if` statement, resulting in a disconnected `else`.", correct: true, rationale: "The semicolon after the `if` condition terminates the `if` statement, leaving the `else` keyword without an associated `if`, causing a compile error." },
            { text: "The variable `a` is not initialized.", correct: false, rationale: "Incorrect, `a` is initialized to 5." },
            { text: "The condition `a > 5` is always false.", correct: false, rationale: "Incorrect, the condition is evaluated correctly." },
        ],
        codeSnippet: "int a = 5;\nif (a > 5); // Error line\n    a = 10;\nelse\n    a = 20;"
    },
    {
        question: "Nested If/Else: What value is assigned to `z`?",
        explanation: "1. `x > 10` ($15 > 10$) is true. 2. The nested `if` is executed. 3. `y < 10` ($5 < 10$) is true, so $z=1$. The nested `else` and outer `else` are skipped.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, the nested `if` condition is met." },
            { text: "2", correct: false, rationale: "Incorrect, related to the nested `else`." },
            { text: "1", correct: true, rationale: "The first `if` is true. The nested `if` is true. Thus, `z` is set to 1." },
            { text: "3", correct: false, rationale: "Incorrect, the outer `else` is skipped." },
        ],
        codeSnippet: "int x = 15, y = 5, z = 0;\nif (x > 10) {\n    if (y < 10) {\n        z = 1;\n    } else {\n        z = 2;\n    }\n} else {\n    z = 3;\n}\nSystem.out.println(z);"
    },
    {
        question: "Ternary Operator: What is the result of this nested ternary operation?",
        explanation: "Innermost first: `(b > 10 ? 30 : 40)` is `(15 > 10 ? 30 : 40)`, which is $30$. Outer ternary: `(a == 10 ? 30 : 50)`. $30$ is assigned to `result`.",
        answers: [
            { text: "40", correct: false, rationale: "Incorrect, related to the outermost `if` condition." },
            { text: "50", correct: false, rationale: "Incorrect, the outermost condition is true." },
            { text: "30", correct: true, rationale: "The inner ternary results in 30 (since $15 > 10$ is true). The outer ternary then compares `10 == 10` and returns the inner result, 30." },
            { text: "10", correct: false, rationale: "Incorrect, this is the value of `a`." },
        ],
        codeSnippet: "int a = 10, b = 15;\nint result = (a == 10) ? (b > 10 ? 30 : 40) : 50;\nSystem.out.println(result);"
    },
    {
        question: "Which of the following conditions ensures that `x` is between 5 and 10 (inclusive)?",
        explanation: "The logical AND operator (`&&`) is required to check if two conditions are simultaneously true. $x \geq 5$ ensures the lower bound, and $x \leq 10$ ensures the upper bound.",
        answers: [
            { text: "x > 5 && x < 10", correct: false, rationale: "Incorrect, this excludes 5 and 10." },
            { text: "x >= 5 || x <= 10", correct: false, rationale: "Incorrect, this is always true for any value of `x`." },
            { text: "x >= 5 && x <= 10", correct: true, rationale: "The logical AND (`&&`) ensures that both the lower bound ($x \geq 5$) and the upper bound ($x \leq 10$) conditions are met." },
            { text: "!(x < 5 || x > 10)", correct: true, rationale: "This is logically equivalent to $x \geq 5$ AND $x \leq 10$ (De Morgan's Laws)." },
        ]
    },
    {
        question: "If/Else: In a complex `if/else if/else` chain, when is the `else` block executed?",
        explanation: "The `else` block is the default case. It is only executed if *none* of the preceding `if` or `else if` conditions in that specific chain evaluated to `true`.",
        answers: [
            { text: "Only if the first `if` condition is false.", correct: false, rationale: "Incorrect, the `else if` conditions must also be false." },
            { text: "If the program encounters an exception.", correct: false, rationale: "Incorrect, exceptions are handled by `try-catch`." },
            { text: "If and only if all preceding `if` and `else if` conditions in the chain evaluate to `false`.", correct: true, rationale: "The `else` block is executed only when all preceding, connected `if` and `else if` conditions in the same logical chain fail." },
            { text: "Always, as it is mandatory for every `if` statement.", correct: false, rationale: "Incorrect, the `else` block is always optional." },
        ]
    },
    {
        question: "Ternary Operator: What is the most appropriate use case for the ternary operator (`? :`)?",
        explanation: "The ternary operator is best used for compact, single-line assignment where the value depends on a boolean condition (e.g., assigning a simple string or numeric value based on a check).",
        answers: [
            { text: "Replacing a multi-statement `if/else` block.", correct: false, rationale: "Incorrect, the ternary operator is intended for simple assignments, not complex logic." },
            { text: "Handling `try-catch` exceptions in a concise manner.", correct: false, rationale: "Incorrect, exceptions cannot be handled by the ternary operator." },
            { text: "Assigning one of two simple values to a variable based on a single boolean condition.", correct: true, rationale: "The ternary operator is designed for concisely assigning a value to a variable based on a single boolean condition." },
            { text: "Calling a method that returns `void`.", correct: false, rationale: "Incorrect, the ternary operator must have expressions that return a value." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "The `if` block checks `x == 10` (true). Inside, the `else` block is *not* executed. The statement `System.out.println(1);` is executed because it is inside the `if` block, but outside the inner `if/else` structure.",
        answers: [
            { text: "2", correct: false, rationale: "Incorrect, 2 is in the inner `else` block." },
            { text: "1", correct: true, rationale: "The inner `if` condition `y == 10` is true, so `System.out.println(1);` is executed, and the inner `else` block is skipped." },
            { text: "3", correct: false, rationale: "Incorrect, 3 is in the outer `else` block." },
            { text: "1\n2", correct: false, rationale: "Incorrect, both are not executed." },
        ],
        codeSnippet: "int x = 10, y = 10;\nif (x == 10) {\n    if (y == 10) {\n        // empty\n    } else {\n        System.out.println(2);\n    }\n    System.out.println(1);\n} else {\n    System.out.println(3);\n}"
    },
    {
        question: "If/Else: If a final primitive variable is used in an `if` condition, how does the compiler treat the unreachable code?",
        explanation: "If the `if` condition can be determined at compile time (e.g., `if (final_boolean_false)`), the Java compiler can determine that the `if` block is unreachable and removes it completely during compilation.",
        answers: [
            { text: "It throws a `RuntimeException` for unreachable code.", correct: false, rationale: "Incorrect, unreachable code causes a compile-time error, not a runtime exception." },
            { text: "The code is included in the bytecode but is never executed.", correct: false, rationale: "Incorrect, the compiler removes it to optimize the code." },
            { text: "The compiler detects and removes the unreachable code during compilation.", correct: true, rationale: "If an `if` condition uses only final compile-time constants, the compiler can optimize the code by removing the unreachable branch." },
            { text: "It issues a warning but compiles the code as is.", correct: false, rationale: "Incorrect, unreachable code is a compile error in Java unless specific conditions are met (which aren't met here)." },
        ]
    },
    {
        question: "Ternary Type Promotion: What is the type of the result of the following ternary expression?",
        explanation: "The result types are `char` (Unicode value of 'A') and `int` (10). The entire expression is promoted to the widest type, which is `int`.",
        answers: [
            { text: "char", correct: false, rationale: "Incorrect, `char` is promoted to `int` when combined with an `int`." },
            { text: "short", correct: false, rationale: "Incorrect, the type is wider than `short`." },
            { text: "int", correct: true, rationale: "The ternary operator promotes the result to the widest type, and `int` is wider than `char`." },
            { text: "String", correct: false, rationale: "Incorrect, string concatenation is not involved." },
        ],
        codeSnippet: "Object result = (true) ? 'A' : 10;"
    },
    {
        question: "Output Prediction: What is the output of the following short-circuited expression?",
        explanation: "The `&&` (AND) short-circuits. `x++ == 5` is true (x becomes 6). The second part `x == 6` is also true. The expression evaluates to true. The final value of `x` is 6.",
        answers: [
            { text: "false 5", correct: false, rationale: "Incorrect, both sides of the `&&` are true." },
            { text: "true 5", correct: false, rationale: "Incorrect, `x` is incremented." },
            { text: "true 6", correct: true, rationale: "The first condition is true, so `x` is incremented. The second condition `6 == 6` is also true. The final value of `x` is 6." },
            { text: "false 6", correct: false, rationale: "Incorrect, the expression evaluates to true." },
        ],
        codeSnippet: "int x = 5;\nboolean b = (x++ == 5 && x == 6);\nSystem.out.println(b + \" \" + x);"
    },
    {
        question: "If/Else: What is the risk of using assignment (`=`) instead of comparison (`==`) in an `if` condition for an object reference?",
        explanation: "Assignment (`=`) sets the reference, and the `if` block checks if the assigned value is non-null. The `if` block will execute if the assignment succeeds and the reference is not null, which is a common source of hard-to-find logical bugs.",
        answers: [
            { text: "A `Compilation Error` because assignment is not allowed in a boolean context.", correct: false, rationale: "Incorrect, assignment of a non-boolean is a compile error, but assignment of a reference is allowed." },
            { text: "The `if` statement executes if the assignment is successful and the assigned value is non-null.", correct: true, rationale: "An assignment expression evaluates to the assigned value; for object references, a non-null result allows the `if` block to execute, often leading to unintended logic." },
            { text: "A `NullPointerException` always occurs.", correct: false, rationale: "Incorrect, the `if` condition prevents this." },
            { text: "The variable on the left side of the assignment becomes eligible for Garbage Collection.", correct: false, rationale: "Incorrect, this affects object lifecycle, not the `if` logic." },
        ]
    },
    {
        question: "Ternary Operator: Given the snippet, what is the type of the `result` variable?",
        explanation: "The two result expressions are an `Integer` (wrapper) and a primitive `int`. During evaluation, the wrapper is unboxed to `int`, and the result is a primitive `int`.",
        answers: [
            { text: "Integer (Wrapper)", correct: false, rationale: "Incorrect, the presence of the primitive `int` forces unboxing and makes the result primitive." },
            { text: "Double (Wrapper)", correct: false, rationale: "Incorrect, no floating-point numbers are involved." },
            { text: "int (primitive)", correct: true, rationale: "When a primitive and a Wrapper type are used as results in a ternary operation, the Wrapper is unboxed, making the overall result type the primitive type." },
            { text: "Object", correct: false, rationale: "Incorrect, the type promotion rules are more specific than `Object`." },
        ],
        codeSnippet: "Integer i = 10;\nint p = 20;\nObject result = (i > p) ? i : p;\n"
    },
    {
        question: "If/Else: What does the 'Dangling Else' problem refer to in programming languages like Java?",
        explanation: "In Java, an `else` block always binds to the nearest preceding *unmatched* `if` statement. This binding rule resolves the ambiguity of which `if` statement the `else` belongs to.",
        answers: [
            { text: "An `else` block that is not directly preceded by an `if` block, causing a compile error.", correct: false, rationale: "Incorrect, the nearest `if` rule resolves this issue." },
            { text: "A condition where an `else` statement could be associated with multiple preceding `if` statements.", correct: true, rationale: "The 'dangling else' is the ambiguity of an `else` belonging to one of two preceding `if` statements, which Java resolves by associating it with the nearest unmatched `if`." },
            { text: "A requirement for using parentheses around all `if` conditions.", correct: false, rationale: "Incorrect, parentheses are for precedence." },
            { text: "An `else` statement placed outside of the current method's scope.", correct: false, rationale: "Incorrect, this would be a scoping error." },
        ]
    },

    // --- IV. Switch Statements (Q41-Q50) ---
    {
        question: "Switch Statements: Which Java data type is **NOT** supported for use in a `switch` statement's control variable?",
        explanation: "Supported types for `switch` are: `byte`, `short`, `char`, `int`, `enum`, `String`, and their corresponding wrappers (`Byte`, `Short`, `Character`, `Integer`). `long` is explicitly not supported.",
        answers: [
            { text: "String", correct: false, rationale: "Incorrect, `String` has been supported since Java 7." },
            { text: "enum", correct: false, rationale: "Incorrect, `enum` types are supported." },
            { text: "long", correct: true, rationale: "The primitive type `long` and its wrapper `Long` are not supported types for the `switch` statement control variable." },
            { text: "char", correct: false, rationale: "Incorrect, `char` is supported." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following `switch` statement?",
        explanation: "The `case 2` is met. Since there is no `break` statement, execution continues to `case 3` (fall-through), then continues to the `default` block, printing $2 \ 3 \ Default$.",
        answers: [
            { text: "2", correct: false, rationale: "Incorrect, the lack of a `break` causes fall-through." },
            { text: "3", correct: false, rationale: "Incorrect, the first matching case is executed." },
            { text: "2\n3\nDefault", correct: true, rationale: "The execution starts at the matching `case 2` and continues through all subsequent cases (fall-through) until a `break` or the end of the `switch` is reached." },
            { text: "Default", correct: false, rationale: "Incorrect, the matching case is executed first." },
        ],
        codeSnippet: "int x = 2;\nswitch (x) {\n    case 1: System.out.println(1); break;\n    case 2: System.out.println(2);\n    case 3: System.out.println(3);\n    default: System.out.println(\"Default\");\n}"
    },
    {
        question: "Which of the following must be a **compile-time constant** when used as a `case` label in a `switch` statement?",
        explanation: "All `case` labels must be constant expressions that can be evaluated at compile time. This is why literal numbers, `enum` constants, and `final` primitives are allowed, but variables (even `final` objects or fields) are not if their value isn't guaranteed at compile time.",
        answers: [
            { text: "A non-final instance variable.", correct: false, rationale: "Incorrect, instance variables are evaluated at runtime." },
            { text: "A method call returning an `int`.", correct: false, rationale: "Incorrect, method calls are not guaranteed to be constant." },
            { text: "A literal or a `final` primitive variable initialized with a constant expression.", correct: true, rationale: "All `case` labels must be compile-time constants so the compiler can determine the jump targets at build time." },
            { text: "An expression involving `System.out.println()`.", correct: false, rationale: "Incorrect, this is an I/O operation." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following `switch` statement using `String`?",
        explanation: "String comparison in `switch` is case-sensitive. The variable `s` is 'b', which does not match 'B'. Execution falls to the `default` case.",
        answers: [
            { text: "B", correct: false, rationale: "Incorrect, String comparison in switch is case-sensitive." },
            { text: "Default", correct: true, rationale: "The `switch` statement is case-sensitive, so 'b' does not match 'B', and execution proceeds to the `default` block." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, `String` is supported." },
            { text: "b", correct: false, rationale: "Incorrect, the `case 'b'` does not exist." },
        ],
        codeSnippet: "String s = \"b\";\nswitch (s) {\n    case \"A\": System.out.println(\"A\"); break;\n    case \"B\": System.out.println(\"B\"); break;\n    default: System.out.println(\"Default\");\n}"
    },
    {
        question: "What happens if a `switch` statement's control variable is a Wrapper class (`Integer`) and the value is `null`?",
        explanation: "Autoboxing/unboxing occurs when the `switch` statement attempts to read the primitive value of the control variable. If the wrapper object is `null`, attempting to unbox it throws a `NullPointerException` at runtime.",
        answers: [
            { text: "The `default` case is executed.", correct: false, rationale: "Incorrect, an exception occurs before the `default` case is reached." },
            { text: "A `NullPointerException` is thrown at runtime.", correct: true, rationale: "Attempting to unbox a `null` Wrapper object (which the switch requires) results in a `NullPointerException`." },
            { text: "A `Compilation Error` occurs.", correct: false, rationale: "Incorrect, the compiler allows `null` to be passed." },
            { text: "The program executes normally, treating `null` as 0.", correct: false, rationale: "Incorrect, Java does not treat `null` as 0." },
        ]
    },
    {
        question: "Output Prediction: What is the output of this `switch` statement involving `break`?",
        explanation: "Case 'b' is executed. It prints `b`. The `break` is missing, so it falls through to `default`, printing `Default`. The `break` in `default` then exits the `switch`.",
        answers: [
            { text: "b", correct: false, rationale: "Incorrect, the `break` is missing from the case block." },
            { text: "a\nb\nDefault", correct: false, rationale: "Incorrect, execution starts at the matching case." },
            { text: "b\nDefault", correct: true, rationale: "Execution starts at `case 'b'`, prints 'b', falls through to `default`, prints 'Default', and then the `break` exits the switch." },
            { text: "Default", correct: false, rationale: "Incorrect, the matching case 'b' is found." },
        ],
        codeSnippet: "char c = 'b';\nswitch (c) {\n    case 'a': System.out.println(\"a\");\n    case 'b': System.out.println(\"b\");\n    default: System.out.println(\"Default\"); break;\n}"
    },
    {
        question: "Which type of code block is mandatory within a `switch` statement?",
        explanation: "The `switch` statement requires a block delimited by curly braces (`{}`) to contain the `case` and `default` labels and their associated statements.",
        answers: [
            { text: "The `default` block.", correct: false, rationale: "Incorrect, the `default` block is optional." },
            { text: "At least one `case` block.", correct: false, rationale: "Incorrect, a switch with only a `default` is valid." },
            { text: "A block enclosed in curly braces (`{}`).", correct: true, rationale: "The `switch` body must be enclosed in curly braces, regardless of whether `case` or `default` labels are present." },
            { text: "A block containing at least one `break` statement.", correct: false, rationale: "Incorrect, `break` statements are optional." },
        ]
    },
    {
        question: "Output Prediction: What happens when the `case 1` block attempts to declare a new variable `y`?",
        explanation: "In a `switch` statement, all `case` labels share the same scope (the `switch` body). If `y` is declared in `case 1`, it is in scope for `case 2`, but redeclaring it results in a compile-time error for a duplicate local variable.",
        answers: [
            { text: "10, y=20 is printed.", correct: false, rationale: "Incorrect, a compile error occurs." },
            { text: "A `Compilation Error` for duplicate local variable declaration.", correct: true, rationale: "All cases within a `switch` share the same local scope, so attempting to redeclare `y` in a subsequent case causes a compile-time error." },
            { text: "10 is printed, and the program terminates.", correct: false, rationale: "Incorrect, a compile error occurs." },
            { text: "A `RuntimeException` occurs due to fall-through.", correct: false, rationale: "Incorrect, this is a compile-time scope issue." },
        ],
        codeSnippet: "int x = 1;\nswitch (x) {\n    case 1: int y = 10; System.out.println(y); break;\n    case 2: int y = 20; System.out.println(y); break; // Error line\n}"
    },
    {
        question: "Given a `switch` with no `default` case and a control variable that does not match any `case` label, what is the behavior?",
        explanation: "If no `case` matches and there is no `default` label, the `switch` statement does nothing. Execution simply continues immediately after the closing curly brace of the `switch` block.",
        answers: [
            { text: "A `RuntimeException` is thrown.", correct: false, rationale: "Incorrect, no exception is thrown." },
            { text: "Execution falls through and attempts to match the next statement.", correct: false, rationale: "Incorrect, execution leaves the `switch` block." },
            { text: "The program terminates.", correct: false, rationale: "Incorrect, the program continues execution." },
            { text: "The program skips the `switch` body and continues after the `switch` block.", correct: true, rationale: "If no `case` matches and there is no `default` block, the `switch` statement body is skipped, and execution continues after the statement." },
        ]
    },
    {
        question: "Output Prediction: What is the output if the value of `s` is null?",
        explanation: "The `String` version of the `switch` statement is implemented using `s.equals(caseLabel)`. If `s` is `null`, attempting to call `equals()` on it results in a `NullPointerException` at runtime.",
        answers: [
            { text: "Compilation Error", correct: false, rationale: "Incorrect, passing `null` to a `String` switch is valid, but dangerous." },
            { text: "Default", correct: false, rationale: "Incorrect, an exception occurs before the default case." },
            { text: "java.lang.NullPointerException", correct: true, rationale: "When the `switch` statement attempts to evaluate the String, calling the underlying `equals()` method on a `null` String variable throws a `NullPointerException`." },
            { text: "The program skips the switch entirely.", correct: false, rationale: "Incorrect, the expression must first be evaluated." },
        ],
        codeSnippet: "String s = null;\nswitch (s) {\n    case \"A\": System.out.println(\"A\"); break;\n    default: System.out.println(\"Default\");\n}"
    },
    {
        question: "Debugging: Which of the following array declarations will result in a **compile-time error** in Java?",
        explanation: "When declaring an array, the square brackets `[]` can be placed after the type (standard) or after the variable name, but they cannot separate the type name (e.g., `int[ ] i;` is valid, but `int i[5];` is invalid for declaration). Option D mixes declaration and instantiation syntax with a fixed size, which is illegal at the declaration stage.",
        answers: [
            { text: "int[] numbers;", correct: false },
            { text: "int numbers[];", correct: false },
            { text: "int numbers[5];", correct: true }, // Illegal: size is only specified during instantiation (new int[5]).
            { text: "int[ ] numbers;", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the initial value of the third element (`arr[2]`) after the array is instantiated?",
        explanation: "When an array is instantiated using `new`, all elements are automatically initialized to their default values. The default value for the primitive type `boolean` is `false`. ",
        answers: [
            { text: "0", correct: false },
            { text: "null", correct: false },
            { text: "true", correct: false },
            { text: "false", correct: true },
        ],
        codeSnippet: "boolean[] arr = new boolean[5];\nSystem.out.println(arr[2]);"
    },
    {
        question: "Debugging: Why does the following code snippet result in a **runtime error**?",
        explanation: "Arrays in Java are zero-indexed. An array of size 5 has indices from 0 to 4. Attempting to access or assign to index 5 (the sixth element) causes a `java.lang.ArrayIndexOutOfBoundsException`.",
        answers: [
            { text: "The length of the array is not final.", correct: false },
            { text: "An `ArrayIndexOutOfBoundsException` occurs because index 5 is outside the valid range [0-4].", correct: true },
            { text: "A `NullPointerException` occurs because array elements were not initialized.", correct: false },
            { text: "The size must be declared as a `final` constant.", correct: false },
        ],
        codeSnippet: "int[] data = new int[5];\ndata[5] = 10;"
    },
    {
        question: "What is the initial value of array elements when an array of **String** objects is instantiated?",
        explanation: "`String` is an object reference type. When an array of reference types is created, each element reference is initialized to `null`. Objects themselves are not created until explicitly instantiated.",
        answers: [
            { text: "An empty string (`\"\"`)", correct: false },
            { text: "null", correct: true },
            { text: "0", correct: false },
            { text: "Compilation Error", correct: false },
        ]
    },
    {
        question: "Which of the following array initializations is the only one that **cannot** use the shorthand initialization syntax (without `new`)?",
        explanation: "The array literal shorthand (`{...}`) can *only* be used at the time of declaration. It cannot be used if you are reassigning or initializing the array in a separate statement after declaration.",
        answers: [
            { text: "Initialization at the time of declaration.", correct: false },
            { text: "Initialization within a method parameter list.", correct: false },
            { text: "Initialization as an instance field in a class.", correct: false },
            { text: "Reassigning an array in a statement separate from the declaration.", correct: true }, // Must use `new String[]{\"a\", \"b\"}`
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet regarding array length?",
        explanation: "The `length` property of an array in Java returns the number of elements it can hold. Array indices range from 0 to `length - 1`. The size specified during instantiation is 7.",
        answers: [
            { text: "6", correct: false },
            { text: "7", correct: true },
            { text: "0", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "double[] prices = new double[7];\nSystem.out.println(prices.length);"
    },
    {
        question: "What happens in memory when the following code executes?",
        explanation: "Line 1 creates an array object (A) on the Heap. Line 2 creates a *new* array object (B) on the Heap. The variable `arr` is reassigned to point to B. Array A loses its single reference and becomes eligible for Garbage Collection.",
        answers: [
            { text: "Array A is resized to 10 elements.", correct: false },
            { text: "A new array B is created, and Array A becomes eligible for GC.", correct: true },
            { text: "A Compilation Error occurs due to attempting to resize the array.", correct: false },
            { text: "Both arrays A and B are now referenced by `arr`.", correct: false },
        ],
        codeSnippet: "int[] arr = new int[5];\narr = new int[10];"
    },
    {
        question: "Which code snippet demonstrates a valid declaration, instantiation, and initialization of a `float` array?",
        explanation: "Option C correctly uses the `f` suffix for float literals and the shorthand initialization, which handles declaration, instantiation, and initialization in one step.",
        answers: [
            { text: "float arr[] = {1.0, 2.0};", correct: false }, // Literals are double by default
            { text: "float arr = new float[2]; arr[0] = 1f;", correct: false }, // Incomplete
            { text: "float[] arr = {1.0f, 2.0f};", correct: true },
            { text: "float arr[] = new float[];", correct: false }, // Missing size
        ]
    },
    {
        question: "If an `int` array of size 10 is passed to a method, and the method changes the value of `arr[0]`, how is the original array in the calling method affected?",
        explanation: "Arrays are objects in Java. When an array is passed to a method, a copy of the **reference** (pass-by-value of the reference) is passed. Both the original variable and the method's parameter point to the *same* array object on the Heap. Changes made inside the method are visible outside.",
        answers: [
            { text: "The original array is unaffected because primitives are passed by value.", correct: false },
            { text: "The original array is modified because arrays are passed by value of the reference.", correct: true },
            { text: "The original array is replaced by a new array in the method.", correct: false },
            { text: "A `StackOverflowError` occurs.", correct: false },
        ]
    },
    {
        question: "Debugging: What is the value of `result` after the loop completes?",
        explanation: "The loop iterates from $i=0$ to $i=4$. The condition $i < data.length$ is true for $i=4$. Inside the loop, the value of `data[i]` is added. The array contains 1, 2, 3, 4, 5. Sum is $1+2+3+4+5 = 15$.",
        answers: [
            { text: "10", correct: false },
            { text: "15", correct: true },
            { text: "20", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[] data = {1, 2, 3, 4, 5};\nint result = 0;\nfor (int i = 0; i < data.length; i++) {\n    result += data[i];\n}"
    },
    {
        question: "Which loop construct is best suited for iterating through all elements of an array when the index is **not** required?",
        explanation: "The enhanced `for` loop (or For-Each loop) is designed specifically for iterating over elements in arrays or collections without the need to manage an explicit index variable.",
        answers: [
            { text: "Standard `for` loop (`for (int i=0...)`)", correct: false },
            { text: "Enhanced `for` loop (For-Each loop)", correct: true },
            { text: "The `while` loop", correct: false },
            { text: "The `do-while` loop", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the For-Each loop?",
        explanation: "The For-Each loop iterates over the values of the array. The array contains 10, 20, 30. The loop prints these values separated by spaces: `10 20 30`.",
        answers: [
            { text: "0 1 2", correct: false },
            { text: "10 20 30", correct: true },
            { text: "3", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[] nums = {10, 20, 30};\nfor (int n : nums) {\n    System.out.print(n + \" \");\n}"
    },
    {
        question: "What is the result of using the shorthand array initialization (`{...}`) on a **final** array reference?",
        explanation: "Declaring the reference as `final` means the variable `ARR` can never be reassigned to point to a different array object. However, the *content* of the array (the elements themselves) remains mutable.",
        answers: [
            { text: "The array length cannot be changed, and elements cannot be changed.", correct: false },
            { text: "The array reference cannot be changed, but its elements can still be modified.", correct: true },
            { text: "A Compilation Error occurs because `final` arrays are disallowed.", correct: false },
            { text: "The array is placed on the Stack instead of the Heap.", correct: false },
        ]
    },
    {
        question: "Debugging: Why does the following code snippet result in a compile-time error?",
        explanation: "When using the shorthand array literal (`{...}`), it must be used during the declaration of the array. To initialize an already declared array (`arr`), you must use the `new` keyword: `arr = new int[]{4, 5, 6};`.",
        answers: [
            { text: "Shorthand array initialization cannot be used after the declaration.", correct: true },
            { text: "The array type is incompatible with the literal values.", correct: false },
            { text: "The size was not specified in the first line.", correct: false },
            { text: "The `int` type does not support array initialization.", correct: false },
        ],
        codeSnippet: "int[] arr;\narr = {4, 5, 6}; // Error line"
    },
    {
        question: "How is memory allocated for an array object in Java?",
        explanation: "Arrays are objects in Java, and all objects (and their content) are allocated on the Heap. The local array reference variable is stored on the Stack, but the array data itself resides on the Heap.",
        answers: [
            { text: "The entire array is allocated on the Stack.", correct: false },
            { text: "The array reference is on the Heap, and the data is on the Stack.", correct: false },
            { text: "The array object and its elements are allocated on the Heap.", correct: true },
            { text: "The array data is stored in the Constant Pool.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "The first statement creates an array A. The second statement assigns the *reference* of A to `b`. Both `a` and `b` point to the same array object. Modifying `b[0]` also changes `a[0]`. The output is 99.",
        answers: [
            { text: "1", correct: false },
            { text: "99", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "Runtime Error", correct: false },
        ],
        codeSnippet: "int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 99;\nSystem.out.println(a[0]);"
    },
    {
        question: "If you declare an array of type `Byte` (the wrapper class), what is the default initial value of its elements?",
        explanation: "`Byte` is a wrapper class, meaning array elements are object references. All object references are initialized to `null` by default when the array is created. ",
        answers: [
            { text: "0", correct: false },
            { text: "0x00 (binary zero)", correct: false },
            { text: "null", correct: true },
            { text: "A new `Byte(0)` object.", correct: false },
        ]
    },
    {
        question: "Which method of iterating an array is best for stopping early (before reaching the end) based on a condition?",
        explanation: "The standard `for` loop provides direct control over the loop index (`i`) and allows the use of the `break` keyword to exit the loop immediately upon meeting a condition.",
        answers: [
            { text: "Enhanced `for` loop", correct: false }, // Cannot use index or break easily
            { text: "Standard `for` loop", correct: true },
            { text: "Using `Arrays.asList().stream().forEach()`", correct: false },
            { text: "The `while` loop", correct: false },
        ]
    },
    {
        question: "Debugging: If you use the `Arrays.sort(arr)` method on an array of custom objects (`MyClass[]`), what must the `MyClass` definition implement?",
        explanation: "The static `Arrays.sort()` method for object arrays requires the array elements to be comparable. This means the class must implement the `java.lang.Comparable` interface.",
        answers: [
            { text: "`java.io.Serializable`", correct: false },
            { text: "`java.lang.Cloneable`", correct: false },
            { text: "`java.lang.Comparable`", correct: true },
            { text: "`java.util.Comparator`", correct: false }, // Comparator is for a different sort method
        ]
    },
    {
        question: "What is the only type of array for which the `Arrays.equals()` method will return **true** if the two arrays have the same elements but are of different primitive types (e.g., `int[]` and `long[]`)?",
        explanation: "The `Arrays.equals()` method is overloaded for each primitive array type and checks for type equality and element equality. It will return `false` for arrays of different primitive types. This question is a trick: *no* array types will return true if their primitive types are different, even if the values are equal.",
        answers: [
            { text: "`int[]` and `long[]`", correct: false },
            { text: "`byte[]` and `short[]`", correct: false },
            { text: "`char[]` and `int[]`", correct: false },
            { text: "None of the above; `Arrays.equals()` requires exact type matching.", correct: true },
        ]
    },

    // --- II. Multi-Dimensional Arrays (Q21-Q50) ---
    {
        question: "Which of the following correctly declares a 2D array of `char`?",
        explanation: "The standard and most readable way to declare a 2D array is with two pairs of brackets immediately following the type, indicating an array of arrays.",
        answers: [
            { text: "char[][] matrix;", correct: true },
            { text: "char[2][2] matrix;", correct: false }, // Size not allowed at declaration
            { text: "char matrix[2][];", correct: false }, // Illegal syntax
            { text: "char[ ] matrix[ ];", correct: true }, // Also valid but less common
        ]
    },
    {
        question: "When instantiating a 3D array (`new int[3][4][5]`), which dimension **must** be specified?",
        explanation: "When instantiating a multi-dimensional array (an array of arrays), the size of the first dimension (the outermost array) must always be specified. The subsequent dimensions can be deferred (creating a ragged array).",
        answers: [
            { text: "The third (innermost) dimension.", correct: false },
            { text: "All dimensions must be specified.", correct: false },
            { text: "The first (outermost) dimension.", correct: true },
            { text: "Only the last dimension.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "`arr[0]` is an array of size 3 (the first row). `arr[1]` is an array of size 2 (the second row). The length of `arr` itself is 2 (the number of rows/inner arrays).",
        answers: [
            { text: "2", correct: true },
            { text: "3", correct: false },
            { text: "5", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2, 3}, {4, 5}};\nSystem.out.println(arr.length);"
    },
    {
        question: "What is the term for a multi-dimensional array where the inner arrays (rows) have different lengths?",
        explanation: "A 'ragged' or 'jagged' array is one where the lengths of the arrays in the lower dimensions are not equal, requiring separate instantiation for each inner array.",
        answers: [
            { text: "A fixed array", correct: false },
            { text: "A matrix array", correct: false },
            { text: "A uniform array", correct: false },
            { text: "A ragged (or jagged) array", correct: true },
        ]
    },
    {
        question: "How would you create a 2D ragged array where the first row has size 5, and the second row has size 10?",
        explanation: "You must first specify the number of rows (`new int[2][]`). Then, you explicitly instantiate each row with its specific size.",
        answers: [
            { text: "int[][] arr = new int[2][{5, 10}];", correct: false },
            { text: "int[][] arr = new int[2][]; arr[0] = new int[5]; arr[1] = new int[10];", correct: true },
            { text: "int[][] arr = new int[5][10];", correct: false },
            { text: "int[][] arr = {{5}, {10}};", correct: false },
        ]
    },
    {
        question: "Debugging: What is the initial value of `arr[1][2]` after instantiation?",
        explanation: "The 2D array is created, and the outer array (size 3) is initialized. Each inner array reference (initially `null`) is then created with size 4. Since the elements are `int`, the default value is 0.",
        answers: [
            { text: "null", correct: false },
            { text: "Compilation Error", correct: false },
            { text: "1", correct: false },
            { text: "0", correct: true },
        ],
        codeSnippet: "int[][] arr = new int[3][4];\nSystem.out.println(arr[1][2]);"
    },
    {
        question: "Output Prediction: What is the output of the following nested loop?",
        explanation: "The outer loop iterates twice (`arr.length` is 2). The inner loop iterates over the length of the current row (`arr[i].length`). Row 0 length is 3. Row 1 length is 2. The code prints the lengths: $3 \ 2$.",
        answers: [
            { text: "3 2", correct: true },
            { text: "3 3", correct: false },
            { text: "5", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2, 3}, {4, 5}};\nfor (int i = 0; i < arr.length; i++) {\n    System.out.print(arr[i].length + \" \");\n}"
    },
    {
        question: "Debugging: Given a 2D array declared as `Object[][]`, what is the initial value of `arr[0]` after instantiation?",
        explanation: "The variable `arr[0]` is the reference to the first inner array. Since the inner arrays are also objects (arrays), the reference `arr[0]` is initialized to **not** `null`, but to the actual array object (size 5). The *elements* within `arr[0]` would be `null`.",
        answers: [
            { text: "null", correct: false },
            { text: "A reference to the `Object[5]` array.", correct: true },
            { text: "0", correct: false },
            { text: "A `NullPointerException`.", correct: false },
        ],
        codeSnippet: "Object[][] arr = new Object[2][5];\n// What is the value of arr[0]?"
    },
    {
        question: "If you have an array declared as `int[][] arr;`, which of the following lines will cause a **compile-time error**?",
        explanation: "Option B is an illegal attempt to use the shorthand array literal syntax (`{...}`) after the declaration. It must be used with `new int[][]` if used in a separate statement.",
        answers: [
            { text: "arr = new int[3][];", correct: false },
            { text: "arr = {{1, 2}, {3, 4}};", correct: true }, // Illegal shorthand use
            { text: "arr = new int[2][2];", correct: false },
            { text: "arr = null;", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the code snippet when accessing the length of the nested element?",
        explanation: "The array is ragged. `arr[0]` is a reference to an array of size 2. `arr[0][1]` is the integer value 2, which is a primitive and does not have a `.length` property. Attempting to access `.length` on a primitive value results in a **compile-time error**.",
        answers: [
            { text: "2", correct: false },
            { text: "Compilation Error", correct: true },
            { text: "Runtime Error", correct: false },
            { text: "1", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2}, {3}};\nSystem.out.println(arr[0][1].length); // Error line"
    },
    {
        question: "Debugging: Why does the following code snippet result in a `NullPointerException`?",
        explanation: "`new int[2][]` instantiates the outer array (size 2), but the inner array references (`arr[0]` and `arr[1]`) are initialized to `null`. Attempting to access an element of a `null` inner array reference causes an NPE.",
        answers: [
            { text: "The inner dimension size was not specified during instantiation.", correct: false },
            { text: "`arr[0]` is `null`, and attempting to access an element of `null` causes an NPE.", correct: true },
            { text: "The array length is too small.", correct: false },
            { text: "Accessing an array element outside a loop is illegal.", correct: false },
        ],
        codeSnippet: "int[][] arr = new int[2][];\nSystem.out.println(arr[0][0]); // Error line"
    },
    {
        question: "When using nested For-Each loops to iterate a 2D array, what is the type of the variable declared in the outer loop?",
        explanation: "A 2D array (`int[][]`) is an array of 1D arrays (`int[]`). The outer loop iterates over the rows, so the type must be the 1D array type (`int[]`).",
        answers: [
            { text: "int (primitive)", correct: false },
            { text: "int[] (1D array)", correct: true },
            { text: "int[][] (2D array)", correct: false },
            { text: "Object", correct: false },
        ]
    },
    {
        question: "Output Prediction: How many times does the inner loop condition get checked?",
        explanation: "Outer loop iterates for $i=0$ to 1 (2 times). Inner loop: $i=0$, iterates $j=0$ to 2 (3 times). $i=1$, iterates $j=0$ to 1 (2 times). Total checks: $3 + 2 = 5$ checks.",
        answers: [
            { text: "3", correct: false },
            { text: "4", correct: false },
            { text: "5", correct: true },
            { text: "6", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2, 3}, {4, 5}};\n// How many times is the inner loop condition (j < arr[i].length) checked?"
    },
    {
        question: "What is the memory consumption difference between `int[][] arr = new int[10][10];` and `int[] arr = new int[100];`?",
        explanation: "The 1D array requires a single array object on the Heap. The 2D array requires 11 objects: one outer array object (size 10) and ten inner array objects (size 10 each). The 2D array consumes significantly more memory for overhead.",
        answers: [
            { text: "They consume the exact same memory.", correct: false },
            { text: "The 1D array consumes slightly more due to contiguous allocation.", correct: false },
            { text: "The 2D array consumes more memory for the overhead of 11 separate array objects.", correct: true },
            { text: "The 2D array consumes less because it uses pointers.", correct: false },
        ]
    },
    {
        question: "Which code snippet correctly uses the shorthand syntax for initializing a 3D array?",
        explanation: "The shorthand syntax requires nested curly braces corresponding to the dimensions: an array of arrays of arrays. Option C correctly nests three levels of braces.",
        answers: [
            { text: "int[][][] arr = {{{1, 2}, {3, 4}}};", correct: true },
            { text: "int[][][] arr = {1, 2, 3};", correct: false },
            { text: "int[][][] arr = new int[3][3][3];", correct: false },
            { text: "int[][][] arr = new int[][][]{1, 2, 3};", correct: false },
        ]
    },
    {
        question: "Debugging: Why will the following code snippet result in a **compile-time error**?",
        explanation: "The first line declares an array of `String` arrays (`String[][]`). The second line uses a shorthand literal for an array of `Object` arrays. Array initialization shorthand requires the types to match exactly; you cannot assign an `Object` array literal to a `String` array variable.",
        answers: [
            { text: "The dimensions are incorrect.", correct: false },
            { text: "The shorthand literal is not allowed in a multi-dimensional assignment.", correct: false },
            { text: "The elements of a `String` array must be initialized to non-null values.", correct: false },
            { text: "The shorthand literal for array reassignment is missing the `new` keyword.", correct: true }, // The use of `{...}` on a separate line requires `new String[][]`
        ],
        codeSnippet: "String[][] arr;\narr = {\"a\", \"b\"}; // Error line"
    },
    {
        question: "Output Prediction: What is the output of the following nested For-Each loop?",
        explanation: "Outer loop iterates over rows: `row` is `int[]`. Inner loop iterates over elements in the current row: `i` is `int`. The code prints $1 \ 2 \ 3 \ 4 \ 5 \ 6$.",
        answers: [
            { text: "1 4", correct: false },
            { text: "1 2 3 4 5 6", correct: true },
            { text: "1 2 3\n4 5 6", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2, 3}, {4, 5, 6}};\nfor (int[] row : arr) {\n    for (int i : row) {\n        System.out.print(i + \" \");\n    }\n}"
    },
    {
        question: "Which of the following describes the difference in initialization between `int[][] arr = new int[2][];` and `int[][] arr = new int[2][3];`?",
        explanation: "Option A creates two array objects on the Heap: the outer array (size 2) and the first inner array (size 3). Option B creates *three* array objects: the outer array (size 2), and two inner array references, both initialized to `null`.",
        answers: [
            { text: "Option B creates two inner arrays of size 3 immediately, while Option A leaves the inner arrays uninitialized (null).", correct: true },
            { text: "Option A results in a compile-time error, while Option B is valid.", correct: false },
            { text: "Option B is a ragged array, and Option A is a uniform array.", correct: false },
            { text: "Option A leaves the outer array uninitialized, and Option B initializes the outer array.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the result of the following assignment and access?",
        explanation: "`arr[0]` is assigned the *reference* of `arr[1]`. Both `arr[0]` and `arr[1]` now point to the same array object `{4, 5, 6}`. Changing `arr[0][0]` to 99 also changes the value accessed by `arr[1][0]`. The output is 99.",
        answers: [
            { text: "4", correct: false },
            { text: "99", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "Runtime Error", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2, 3}, {4, 5, 6}};\narr[0] = arr[1];\narr[0][0] = 99;\nSystem.out.println(arr[1][0]);"
    },
    {
        question: "If you have a 4D array of type `String[][][][] arr;`, what is the type of the variable used in the third nested For-Each loop?",
        explanation: "1st loop: `String[][][]`. 2nd loop: `String[][]`. 3rd loop: `String[]`. The variable in the third loop iterates over 1D arrays of Strings, so the type is `String[]`.",
        answers: [
            { text: "String", correct: false },
            { text: "String[]", correct: true },
            { text: "String[][]", correct: false },
            { text: "String[][][]", correct: false },
        ]
    },
    {
        question: "Debugging: Why does the following code snippet result in a **compile-time error**?",
        explanation: "When instantiating a multi-dimensional array, if you omit inner dimensions (creating a ragged array), the brackets must be empty. You cannot specify the second dimension's size (`[5]`) while omitting the first dimension's size.",
        answers: [
            { text: "The array is too large for the Heap.", correct: false },
            { text: "You cannot specify the size of a trailing dimension while omitting a preceding one.", correct: true },
            { text: "The length of the first dimension must be constant.", correct: false },
            { text: "The array must be initialized immediately.", correct: false },
        ],
        codeSnippet: "int[][] arr = new int[][5]; // Error line"
    },
    {
        question: "Output Prediction: What is the output of the following loop over a ragged array?",
        explanation: "Outer loop: $i=0$ (prints 1, 2, 3), $i=1$ (prints 4, 5), $i=2$ (NPE because `arr[2]` is `null`). The loop terminates immediately upon the `NullPointerException` at `arr[i].length` when $i=2$.",
        answers: [
            { text: "1 2 3 4 5", correct: false },
            { text: "1 2 3 4 5\nNullPointerException", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "1 2 3", correct: false },
        ],
        codeSnippet: "int[][] arr = new int[3][];\narr[0] = new int[]{1, 2, 3};\narr[1] = new int[]{4, 5};\nfor (int i = 0; i < arr.length; i++) {\n    for (int j = 0; j < arr[i].length; j++) {\n        System.out.print(arr[i][j] + \" \");\n    }\n}"
    },
    {
        question: "What is the result of using `Arrays.deepEquals()` compared to `Arrays.equals()` on two identical 2D arrays?",
        explanation: "`Arrays.equals()` is shallow for object arrays (including multi-dimensional arrays); it checks if the top-level references are the same. `Arrays.deepEquals()` recursively checks the content of the inner arrays, ensuring the element values match.",
        answers: [
            { text: "Both methods perform a shallow comparison (checking only the outer array references).", correct: false },
            { text: "`equals()` checks content recursively, while `deepEquals()` only checks the references.", correct: false },
            { text: "`deepEquals()` performs a recursive content check, while `equals()` only checks the top-level references.", correct: true },
            { text: "`deepEquals()` results in a compilation error for primitive arrays.", correct: false },
        ]
    },
    {
        question: "Which of the following correctly instantiates a 2D array and leaves the innermost arrays available for late instantiation?",
        explanation: "You must specify the size of the outer array (the array of arrays) but leave the inner dimension empty. Option D specifies the number of rows but leaves the column sizes (inner array sizes) open.",
        answers: [
            { text: "String[][] matrix = new String[][];", correct: false },
            { text: "String[][] matrix = new String[][4];", correct: false },
            { text: "String[][] matrix = new String[ ][ ];", correct: false },
            { text: "String[][] matrix = new String[4][];", correct: true },
        ]
    },
    {
        question: "Debugging: Given an array of wrapper objects (`Integer[]`), why might an `ArrayIndexOutOfBoundsException` still occur during iteration?",
        explanation: "The exception occurs when accessing the array element, not when processing the element. Even if the elements are `null` (or valid), if the loop condition (e.g., `<arr.length`) is wrong, the loop might try to access an index that doesn't exist.",
        answers: [
            { text: "Because the Wrapper class is immutable.", correct: false },
            { text: "Attempting to unbox a `null` element.", correct: false }, // That causes NPE
            { text: "The loop index exceeds the array bounds, regardless of the element value.", correct: true },
            { text: "The array length is zero.", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `count`?",
        explanation: "The array is instantiated, initializing all `int` elements to 0. The For-Each loop iterates over these values. The increment `count++` executes 10 times. The output is 10.",
        answers: [
            { text: "0", correct: false },
            { text: "10", correct: true },
            { text: "9", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[] arr = new int[10];\nint count = 0;\nfor (int i : arr) {\n    count++;\n}\nSystem.out.println(count);"
    },
    {
        question: "In a 2D array, if you access `arr[0]`, what is the type of the value returned?",
        explanation: "A 2D array (`T[][]`) is an array of 1D arrays (`T[]`). Accessing the element at index 0 of the outer array returns the reference to the first inner array, which has the type `int[]`.",
        answers: [
            { text: "int (primitive)", correct: false },
            { text: "int[] (1D array)", correct: true },
            { text: "int[][] (2D array)", correct: false },
            { text: "Object", correct: false },
        ],
        codeSnippet: "int[][] arr = new int[2][2];\n// What is the type of arr[0]?"
    },
    {
        question: "If `arr` is a valid 2D array, which expression returns the total number of elements in the array (sum of all elements in all inner arrays)?",
        explanation: "You must iterate through the outer array (`arr`), and for each inner array (`arr[i]`), you must add its length (`arr[i].length`) to get the total number of elements.",
        answers: [
            { text: "arr.length * arr[0].length", correct: false }, // Only works for non-ragged arrays
            { text: "arr.length", correct: false },
            { text: "Iterate through outer loop and sum arr[i].length", correct: true },
            { text: "arr[arr.length-1].length", correct: false },
        ]
    },
    {
        question: "Debugging: Why does the following code snippet result in a **compile-time error**?",
        explanation: "The expression `arr[i][j]` is an `int` primitive. The For-Each loop's local variable must match the element type. The loop attempts to iterate over the *values* of the array, not the `arr[i]` references.",
        answers: [
            { text: "The type of the variable `i` must be `int[][]`.", correct: false },
            { text: "The type of the variable `row` must be `int`.", correct: false },
            { text: "The loop is attempting to iterate over the `int` elements of the array, so the inner variable type must be `int`.", correct: true },
            { text: "The For-Each loop cannot be nested.", correct: false },
        ],
        codeSnippet: "int[][] arr = new int[2][2];\nfor (int row : arr) {\n    for (int i : row) {\n        // ...\n    }\n} // Error line: row should be int[]"
    },
    {
        question: "Output Prediction: What is the final value of `count`?",
        explanation: "The array is ragged. The loops are standard. Outer loop iterates twice. Inner loop iterates three times (row 0) + two times (row 1). Total iterations = $3 + 2 = 5$. The count is 5.",
        answers: [
            { text: "4", correct: false },
            { text: "5", correct: true },
            { text: "6", correct: false },
            { text: "Compilation Error", correct: false },
        ],
        codeSnippet: "int[][] arr = {{1, 2, 3}, {4, 5}};\nint count = 0;\nfor (int i = 0; i < arr.length; i++) {\n    for (int j = 0; j < arr[i].length; j++) {\n        count++;\n    }\n}\nSystem.out.println(count);"
    },
    {
        question: "When creating an array of `Object` references, why is the array still considered type-safe (specifically regarding the reference type)?",
        explanation: "Arrays, unlike generic collections, carry their component type information at runtime (reification). This means a `String[]` will prevent you from inserting a non-String object, resulting in an `ArrayStoreException` at runtime.",
        answers: [
            { text: "The array is automatically converted to a `List` at runtime.", correct: false },
            { text: "Array creation is safe, but insertion of an incompatible object will cause an `ArrayStoreException` at runtime.", correct: true },
            { text: "The component type is completely erased by the JVM.", correct: false },
            { text: "All objects in Java can be stored in any array.", correct: false },
        ]
    },
    {
        question: "Which of the following is a valid way to instantiate an array with a size determined by a runtime variable?",
        explanation: "Array sizes can be determined by any `int` expression at runtime; they do not need to be compile-time constants. Option C uses a variable to determine the size, which is perfectly valid.",
        answers: [
            { text: "int[] arr = new int[new Object().hashCode()];", correct: false },
            { text: "int[] arr = new int[Integer.MAX_VALUE + 1];", correct: false },
            { text: "int size = 5; int[] arr = new int[size];", correct: true },
            { text: "int[] arr = new int[10.5];", correct: false },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet regarding array modification within a loop?",
        explanation: "The For-Each loop iterates over copies of the array *values*. Changing the local loop variable `i` does **not** change the elements of the original array `nums`. The array remains `{10, 20, 30}`.",
        answers: [
            { text: "11, 21, 31", correct: false },
            { text: "10, 20, 30", correct: true },
            { text: "Compilation Error", correct: false },
            { text: "Runtime Error", correct: false },
        ],
        codeSnippet: "int[] nums = {10, 20, 30};\nfor (int i : nums) {\n    i++;\n}\nfor (int num : nums) {\n    System.out.print(num + \", \");\n}"
    },
    {
        question: "Debugging: Given a `String[] arr`, why can you call `arr[0].toUpperCase()` without a `NullPointerException` if the array was initialized with a literal?",
        explanation: "The shorthand initialization `{\"a\", \"b\"}` creates the `String` objects on the Heap, and the array references point to these objects. Thus, `arr[0]` is a valid `String` object reference, not `null`.",
        answers: [
            { text: "The array is automatically filled with empty strings.", correct: false },
            { text: "The shorthand initialization creates non-null `String` objects for each element.", correct: true },
            { text: "The compiler forces the initialization of all elements.", correct: false },
            { text: "The `toUpperCase()` method handles null references.", correct: false },
        ],
        codeSnippet: "String[] arr = {\"a\", \"b\"};\n// Why no NPE on arr[0].toUpperCase()?"
    },
    {
        question: "If you have a 3D array (`int[][][]`) and access `arr[1][2]`, what is the type of the value returned?",
        explanation: "A 3D array is an array of 2D arrays. `arr[1]` returns a 2D array (`int[][]`). Accessing `arr[1][2]` returns an element of that 2D array, which is a 1D array (`int[]`).",
        answers: [
            { text: "int (primitive)", correct: false },
            { text: "int[] (1D array)", correct: true },
            { text: "int[][] (2D array)", correct: false },
            { text: "int[][][] (3D array)", correct: false },
        ]
    },
    {
        question: "Which of the following creates a uniform 2D array of size 5x5 where all elements are initialized to the primitive equivalent of `null` (zero)?",
        explanation: "Instantiation using `new T[size1][size2]` immediately creates a uniform array, and since `int` is a primitive, all elements are initialized to 0.",
        answers: [
            { text: "int[][] arr = {{5}, {5}};", correct: false },
            { text: "int[][] arr = new int[5][5];", correct: true },
            { text: "int[][] arr = new int[5][];", correct: false },
            { text: "int[][] arr = new int[][]{5, 5};", correct: false },
        ]
    },


    {
        question: "Output Prediction: What is the final value of `count`?",
        explanation: "The loop iterates 5 times ($i=0$ to $4$). In the first iteration ($i=0$), `continue` skips the increment. In subsequent iterations, `count` increases. $i=1, 2, 3, 4$ adds 4 to count. The initial value is 10, so $10 + 4 = 14$.",
        answers: [
            { text: "10", correct: false, rationale: "Incorrect, the loop continues after the first iteration." },
            { text: "14", correct: true, rationale: "The loop iterates 5 times. The `continue` executes only when $i=0$, skipping the increment. For $i=1, 2, 3, 4$, the increment happens 4 times." },
            { text: "15", correct: false, rationale: "Incorrect, the first increment is skipped." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, `continue` is valid." },
        ],
        codeSnippet: "int count = 10;\nfor (int i = 0; i < 5; i++) {\n    if (i == 0) {\n        continue;\n    }\n    count++;\n}\nSystem.out.println(count);"
    },
    {
        question: "Debugging: Why does the following `for` loop result in an **infinite loop**?",
        explanation: "The condition `i != 5` is checked. The increment is $i += 2$. The sequence of $i$ is $1, 3, 5, 7, ...$. Since $i$ starts at 1 and increases by 2, it will never equal 5, causing the loop to run indefinitely.",
        answers: [
            { text: "The initialization step is missing.", correct: false, rationale: "Incorrect, $i$ is initialized to 1." },
            { text: "The variable `i` is incremented by 2, causing it to skip the value 5 and the loop condition never becomes false.", correct: true, },
            { text: "The `break` keyword is missing.", correct: false, rationale: "Incorrect, `break` is not mandatory." },
            { text: "The condition should use `<` instead of `!=`.", correct: false, rationale: "Incorrect, `!=` is allowed but dangerous." },
        ],
        codeSnippet: "for (int i = 1; i != 5; i += 2) {\n    // ...\n}"
    },
    {
        question: "Output Prediction: What value is printed by the labeled `break` statement?",
        explanation: "The inner `if` condition (`i == 1`) is met. The labeled `break OUTER` terminates the *entire* outer loop, skipping all subsequent iterations and continuing execution after the outer loop. The value printed is $0 \ 0$.",
        answers: [
            { text: "0 0", correct: true, rationale: "The labeled `break` immediately exits the loop labeled `OUTER` when $i=1$, skipping all remaining iterations of both inner and outer loops." },
            { text: "0 0\n0 1", correct: false, rationale: "Incorrect, the outer loop exits immediately." },
            { text: "1 0", correct: false, rationale: "Incorrect, the loop exits before $i$ is incremented further." },
            { text: "1 1", correct: false, rationale: "Incorrect, the loop exits before $i$ is incremented further." },
        ],
        codeSnippet: "OUTER: for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (i == 1) {\n            break OUTER;\n        }\n        System.out.print(i + \" \" + j);\n    }\n}"
    },
    {
        question: "Which of the following describes the difference between `break` and `continue` in a standard `for` loop?",
        explanation: "`break` causes the program flow to jump completely out of the loop and continue after it. `continue` causes the program flow to skip the rest of the current iteration and immediately jump to the update/increment expression of the loop.",
        answers: [
            { text: "`break` exits the nearest loop; `continue` exits the entire method.", correct: false, rationale: "Incorrect, `continue` jumps to the next iteration." },
            { text: "`break` exits the nearest loop; `continue` skips the rest of the current iteration and goes to the update expression.", correct: true, },
            { text: "`break` is only for `switch` statements; `continue` is only for loops.", correct: false, rationale: "Incorrect, `break` is used in both contexts." },
            { text: "Both statements are only permitted inside `if` blocks.", correct: false, rationale: "Incorrect, they can be used anywhere inside a loop body." },
        ]
    },
    {
        question: "Debugging: Why does the following `for` loop result in a **compile-time error**?",
        explanation: "The loop body contains an unreachable statement (`System.out.println(1);`) because the `break` statement precedes it, guaranteeing that the `println(1)` will never be executed. Java's compiler flags this as an unreachable code error.",
        answers: [
            { text: "The loop condition is always true, causing an infinite loop.", correct: false, rationale: "Incorrect, the `break` prevents the infinite loop." },
            { text: "The `break` statement makes the following statement (`System.out.println(1);`) unreachable, causing a compile-time error.", correct: true, },
            { text: "The variable `i` is not used in the loop body.", correct: false, rationale: "Incorrect, the compiler allows unused variables." },
            { text: "The semicolon after the loop header creates an empty loop body.", correct: false, rationale: "Incorrect, the semicolon is not present." },
        ],
        codeSnippet: "for (int i = 0; i < 5; i++) {\n    break;\n    System.out.println(1); // Error line\n}"
    },
    {
        question: "Output Prediction: What is the final value of `x`?",
        explanation: "The loop condition is empty, making it an infinite loop. The loop body executes once: $x$ becomes $1$. The `break` exits the loop immediately. The output is $1$.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, the increment happens once." },
            { text: "1", correct: true, rationale: "The empty condition makes it an infinite loop, but the `break` immediately executes after the first iteration ($x=1$), exiting the loop." },
            { text: "5", correct: false, rationale: "Incorrect, the loop only runs once." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the `break` prevents the infinite loop." },
        ],
        codeSnippet: "int x = 0;\nfor (;;) {\n    x++;\n    break;\n}\nSystem.out.println(x);"
    },
    {
        question: "Given two nested loops, what is the effect of using `continue` without a label in the **inner** loop?",
        explanation: "An unlabeled `continue` always applies to the *nearest* containing loop structure. In nested loops, `continue` inside the inner loop skips the remainder of the inner loop's body and proceeds to the inner loop's update expression.",
        answers: [
            { text: "It skips the current iteration of the outer loop.", correct: false, rationale: "Incorrect, this requires a labeled `continue`." },
            { text: "It immediately exits both loops.", correct: false, rationale: "Incorrect, this requires a labeled `break`." },
            { text: "It skips the remainder of the inner loop body and proceeds to the inner loop's update/increment expression.", correct: true, },
            { text: "It skips the inner loop entirely and moves to the outer loop's next iteration.", correct: false, rationale: "Incorrect, it doesn't skip the whole inner loop." },
        ]
    },
    {
        question: "Output Prediction: What is the output when the labeled `continue` is executed?",
        explanation: "When $i=1$, the `continue OUTER` is executed. This skips the rest of the inner loop body and the inner loop's iteration, immediately jumping to the *update* expression of the `OUTER` loop (i.e., $i++$). The output is $0 \ 0 \ 2 \ 0$.",
        answers: [
            { text: "0 0 1 0 1 1 2 0", correct: false, rationale: "Incorrect, the inner loop continues after the outer `continue`." },
            { text: "0 0 2 0", correct: true, rationale: "When $i=1$, the outer loop continues (skips inner loop). $i$ becomes 2. Inner loop runs for $i=2$, printing $2 \ 0$. The inner `if` prevents printing for $j=1$." },
            { text: "0 0 0 1 2 0 2 1", correct: false, rationale: "Incorrect, the inner loop also prints." },
            { text: "1 0 2 0", correct: false, rationale: "Incorrect, the loop starts at $i=0$." },
        ],
        codeSnippet: "OUTER: for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 2; j++) {\n        if (i == 1) {\n            continue OUTER;\n        }\n        if (j == 1) {\n            continue;\n        }\n        System.out.print(i + \" \" + j);\n    }\n}"
    },
    {
        question: "Which of the following is **not** a required component of a standard Java `for` loop header?",
        explanation: "The initialization, condition, and update expressions are the three optional parts of the standard `for` loop, separated by semicolons. While typically used for iteration, none are strictly required syntactically (e.g., `for (;;)` is valid).",
        answers: [
            { text: "Initialization expression (executed once).", correct: false, rationale: "Incorrect, it's optional syntactically (can be empty)." },
            { text: "Loop condition (must be a boolean).", correct: false, rationale: "Incorrect, it's optional syntactically (default is true)." },
            { text: "Update expression (executed after each iteration).", correct: false, rationale: "Incorrect, it's optional syntactically (can be empty)." },
            { text: "Curly braces `{}` around the loop body.", correct: true, rationale: "The loop body is optional; if there is only one statement, the braces can be omitted (though discouraged)." },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `sum`?",
        explanation: "Outer loop: $i=0$ (runs twice). Inner loop: $j=0$. The inner loop condition `j < 2` is always false because $j$ starts at $2$. The inner loop never executes. Sum remains 0.",
        answers: [
            { text: "0", correct: true, rationale: "The inner loop's condition ($j < 2$) is immediately false because $j$ starts at 2. The body of the inner loop never executes." },
            { text: "4", correct: false, rationale: "Incorrect, the inner loop never executes." },
            { text: "2", correct: false, rationale: "Incorrect, the inner loop never executes." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid syntax." },
        ],
        codeSnippet: "int sum = 0;\nfor (int i = 0; i < 2; i++) {\n    for (int j = 2; j < 2; j++) {\n        sum += 1;\n    }\n}\nSystem.out.println(sum);"
    },
    {
        question: "Debugging: What is the consequence of placing a semicolon immediately after the `for` loop header?",
        explanation: "The semicolon terminates the `for` statement, making the loop body an empty statement. The loop runs 10 times, executing the empty body. After the loop, `i` is 10. The `System.out.println(i)` is executed once after the loop completes.",
        answers: [
            { text: "A compile-time error due to a detached body.", correct: false, rationale: "Incorrect, this creates an empty loop body, which is valid." },
            { text: "The loop runs 10 times, then `i` is 10 and 10 is printed once.", correct: true, },
            { text: "The loop runs indefinitely (infinite loop).", correct: false, rationale: "Incorrect, the update expression is present." },
            { text: "The statement `System.out.println(i)` is executed 10 times.", correct: false, rationale: "Incorrect, the semicolon separates the loop from the print statement." },
        ],
        codeSnippet: "for (int i = 0; i < 10; i++);\nSystem.out.println(i);"
    },
    {
        question: "In a standard `for` loop, how can you declare variables in the initialization expression that are visible outside the loop?",
        explanation: "Variables declared inside the `for` loop initialization expression are scoped *only* to the loop itself. To make them visible outside, they must be declared before the loop header.",
        answers: [
            { text: "Use the `public` modifier.", correct: false, rationale: "Incorrect, visibility is determined by scope, not access modifiers." },
            { text: "Declare the variable before the loop header.", correct: true, },
            { text: "Use the `static` modifier.", correct: false, rationale: "Incorrect, `static` relates to class scope." },
            { text: "Use multiple variable declarations in the initialization expression.", correct: false, rationale: "Incorrect, still loop-scoped." },
        ],
        codeSnippet: "int i = 0;\nfor (; i < 5; i++) { ... }"
    },
    {
        question: "Output Prediction: What is the final value of `i` and `j` after the standard `for` loop executes?",
        explanation: "The loop runs for $i=0$ and $i=1$. When $i=2$, the condition fails. The variable $i$ is incremented at the end of the last successful iteration and tested again. $i$ is $2$. $j$ is updated only twice ($j=2$). The output is $2 \ 2$.",
        answers: [
            { text: "2 2", correct: true, rationale: "The loop runs for $i=0$ and $i=1$. When $i=2$, the condition $i < 2$ is false. The last value of $i$ is 2. $j$ is incremented twice, resulting in 2." },
            { text: "1 2", correct: false, rationale: "Incorrect, the loop control variable is tested after the final increment." },
            { text: "2 1", correct: false, rationale: "Incorrect, $j$ is incremented twice." },
            { text: "3 3", correct: false, rationale: "Incorrect, the loop condition is $i < 2$." },
        ],
        codeSnippet: "int j = 0;\nfor (int i = 0; i < 2; i++, j++) {\n    // ...\n}\nSystem.out.println(i + \" \" + j); // Assume i is declared outside or printed within the loop body for simplicity."
    },
    {
        question: "Which of the following correctly uses the **labeled continue** to skip the rest of the inner loop and jump to the next iteration of the **outer** loop?",
        explanation: "Labeled `continue` skips to the update expression of the loop specified by the label. The label must be placed immediately before the loop it controls.",
        answers: [
            { text: "```java\nOUTER: for (...) { inner: for (...) { continue inner; } }\n```", correct: false, rationale: "Incorrect, `continue inner` skips to the inner loop's update." },
            { text: "```java\nOUTER: for (...) { inner: for (...) { continue OUTER; } }\n```", correct: true, },
            { text: "```java\nfor (...) OUTER: { for (...) { continue OUTER; } }\n```", correct: false, rationale: "Incorrect, the label must precede the loop." },
            { text: "```java\nfor (...) { for (...) { continue; } }\n```", correct: false, rationale: "Incorrect, this applies to the inner loop only." },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `result`?",
        explanation: "The loop runs 5 times ($i=0$ to $4$). When $i=2$, `continue` is executed, skipping `result += 10;`. The increment is skipped once. Result: $0 + (4 \times 10) = 40$.",
        answers: [
            { text: "50", correct: false, rationale: "Incorrect, one iteration is skipped." },
            { text: "40", correct: true, rationale: "The loop iterates 5 times. When $i=2$, the `continue` skips the addition of 10. Thus, $10 \times 4$ is added, resulting in 40." },
            { text: "30", correct: false, rationale: "Incorrect, the loop still runs 5 times." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid syntax." },
        ],
        codeSnippet: "int result = 0;\nfor (int i = 0; i < 5; i++) {\n    if (i == 2) continue;\n    result += 10;\n}\nSystem.out.println(result);"
    },

    // --- II. While and Do/While Loops (Q16-Q25) ---
    {
        question: "Output Prediction: What is the final value of `count`?",
        explanation: "The `do/while` loop executes its body at least once. $i=0$, prints $0$, $i$ becomes $1$. The condition $1 < 0$ is false. The loop terminates. Count is 1.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, the loop executes once." },
            { text: "1", correct: true, rationale: "The `do/while` loop executes at least once. $i$ starts at 0, is printed, and then incremented to 1. The condition $1 < 0$ is then checked and found false." },
            { text: "-1", correct: false, rationale: "Incorrect, the condition stops the loop." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the condition is checked." },
        ],
        codeSnippet: "int i = 0;\nint count = 0;\ndo {\n    System.out.println(i);\n    i++;\n    count++;\n} while (i < 0);\nSystem.out.println(count);"
    },
    {
        question: "Which statement correctly identifies the core difference between `while` and `do/while` loops?",
        explanation: "The `while` loop checks the condition *before* the first iteration, meaning the body might never run. The `do/while` loop checks the condition *after* the first iteration, guaranteeing at least one execution.",
        answers: [
            { text: "`while` is for definite iterations; `do/while` is for indefinite iterations.", correct: false, rationale: "Incorrect, both handle indefinite iterations." },
            { text: "`while` checks the condition before the first iteration; `do/while` checks the condition after the first iteration.", correct: true, },
            { text: "`do/while` uses labeled `break` and `continue`; `while` does not.", correct: false, rationale: "Incorrect, both can use labels." },
            { text: "`do/while` is for pre-test loops; `while` is for post-test loops.", correct: false, rationale: "Incorrect, `while` is pre-test, `do/while` is post-test." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following `while` loop?",
        explanation: "$x$ starts at 10. The condition $10 < 10$ is immediately false. The loop body never executes. The output is $10$.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, $x$ starts at 10." },
            { text: "9", correct: false, rationale: "Incorrect, the body never runs." },
            { text: "10", correct: true, rationale: "The `while` loop is a pre-test loop. Since $10 < 10$ is false initially, the loop body is skipped entirely." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the condition is tested." },
        ],
        codeSnippet: "int x = 10;\nwhile (x < 10) {\n    x--;\n}\nSystem.out.println(x);"
    },
    {
        question: "Debugging: What is the most likely cause of an infinite loop in a `while` statement?",
        explanation: "An infinite loop occurs when the loop condition never evaluates to `false`. This usually means the variables involved in the condition are not being updated within the loop body in a way that allows the condition to fail.",
        answers: [
            { text: "The `break` statement is inside the loop.", correct: false, rationale: "Incorrect, `break` prevents infinite loops." },
            { text: "The loop condition is not updated within the loop body or is updated incorrectly.", correct: true, },
            { text: "The loop control variable is declared as `final`.", correct: false, rationale: "Incorrect, `final` variable is allowed." },
            { text: "The loop is nested inside another loop.", correct: false, rationale: "Incorrect, nesting doesn't inherently cause infinite loops." },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `x`?",
        explanation: "$x$ starts at 5. 1st iteration: $5 > 0$ is true. $x$ becomes $4$. 2nd iteration: $4 > 0$ is true. $x$ becomes $3$. ... 5th iteration: $1 > 0$ is true. $x$ becomes $0$. 6th iteration: $0 > 0$ is false. Loop terminates. Output is $0$.",
        answers: [
            { text: "0", correct: true, rationale: "The loop runs while $x$ is positive. After 5 iterations, $x$ is decremented to 0, and the condition $0 > 0$ is false, causing the loop to terminate." },
            { text: "1", correct: false, rationale: "Incorrect, $x$ is decremented to 0 before termination." },
            { text: "5", correct: false, rationale: "Incorrect, the loop runs." },
            { text: "6", correct: false, rationale: "Incorrect, $x$ is decremented." },
        ],
        codeSnippet: "int x = 5;\nwhile (x > 0) {\n    x--;\n}\nSystem.out.println(x);"
    },
    {
        question: "If a `break` statement is used inside a `do/while` loop, where does execution continue after the `break`?",
        explanation: "`break` immediately terminates the nearest enclosing loop (which is the `do/while` loop). Execution continues at the statement immediately following the `do/while` loop's closing parenthesis and semicolon.",
        answers: [
            { text: "At the condition check of the `do/while` loop.", correct: false, rationale: "Incorrect, `break` skips the condition check." },
            { text: "At the beginning of the `do` block for the next iteration.", correct: false, rationale: "Incorrect, this describes `continue`." },
            { text: "At the statement immediately following the `do/while` loop.", correct: true, },
            { text: "A labeled `continue` is required to exit a `do/while` loop.", correct: false, rationale: "Incorrect, `break` is sufficient." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following `while` loop using `continue`?",
        explanation: "$x$ starts at 1. 1st iteration: $1 < 5$ is true. $x=2$. `continue` skips print. 2nd iteration: $x=3$. `continue` skips print. 3rd iteration: $x=4$. `continue` skips print. 4th iteration: $x=5$. `continue` skips print. 5th iteration: $5 < 5$ is false. Loop terminates. Nothing is printed. Output is the final value of $x$, which is 5.",
        answers: [
            { text: "1 2 3 4 5", correct: false, rationale: "Incorrect, `continue` skips the print." },
            { text: "5", correct: true, rationale: "The loop runs 4 times (for $x=1, 2, 3, 4$). In each iteration, $x$ is incremented, and then `continue` skips the print statement. The loop terminates when $x=5$." },
            { text: "4", correct: false, rationale: "Incorrect, $x$ is 5 after the last successful increment." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, $x$ is incremented." },
        ],
        codeSnippet: "int x = 1;\nwhile (x < 5) {\n    x++;\n    continue;\n    System.out.println(x); // Unreachable statement\n}\nSystem.out.println(x);"
    },
    {
        question: "What is the primary motivation for choosing a `do/while` loop over a `while` loop?",
        explanation: "The `do/while` loop is specifically designed for situations where the logic requires the loop body to be executed at least once, even if the termination condition is initially met (or immediately false).",
        answers: [
            { text: "Improved performance over `while` loops.", correct: false, rationale: "Incorrect, performance is negligible." },
            { text: "To guarantee that the loop body executes at least once.", correct: true, },
            { text: "To allow the use of `break` and `continue`.", correct: false, rationale: "Incorrect, both allow `break` and `continue`." },
            { text: "To simplify array iteration.", correct: false, rationale: "Incorrect, the enhanced `for` loop is better for arrays." },
        ]
    },
    {
        question: "Debugging: Why does the following `while` loop result in a **compile-time error**?",
        explanation: "The expression in the `while` condition must evaluate to a boolean (`true` or `false`). Assigning an integer (`x=10`) is a common C/C++ construct but is illegal in Java. This is a crucial loop construct rule.",
        answers: [
            { text: "The variable `x` is declared as `final`.", correct: false, rationale: "Incorrect, `final` is allowed." },
            { text: "The expression `(x=10)` evaluates to an integer, but the `while` condition requires a boolean.", correct: true, },
            { text: "The `System.out.println(x)` statement is unreachable.", correct: false, rationale: "Incorrect, the loop body is fine." },
            { text: "The loop control variable must be initialized to 0.", correct: false, rationale: "Incorrect, initialization value doesn't matter." },
        ],
        codeSnippet: "int x = 0;\nwhile (x = 10) { // Error line\n    System.out.println(x);\n}"
    },
    {
        question: "Output Prediction: What is the final value of `i`?",
        explanation: "The `do/while` loop runs at least once. $i$ is $0$, prints $0$, $i$ becomes $1$. Condition: $1 \leq 0$ is false. Loop terminates. Output is $1$.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, $i$ is incremented once." },
            { text: "1", correct: true, rationale: "The loop body executes once, printing 0 and incrementing $i$ to 1. The condition $1 \leq 0$ is then false, terminating the loop." },
            { text: "-1", correct: false, rationale: "Incorrect, $i$ starts at 0." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the condition is checked." },
        ],
        codeSnippet: "int i = 0;\ndo {\n    System.out.println(i);\n    i++;\n} while (i <= 0);\nSystem.out.println(i);"
    },

    // --- III. Enhanced For Loop (For-Each) (Q26-Q35) ---
    {
        question: "What is the primary limitation of the enhanced `for` loop compared to the standard `for` loop?",
        explanation: "The enhanced `for` loop is designed only for reading elements sequentially. It does not provide access to the array/collection index and cannot modify the underlying collection/array structure (e.g., insertion/deletion).",
        answers: [
            { text: "It cannot be used with arrays, only collections.", correct: false, rationale: "Incorrect, it works with both." },
            { text: "It cannot use `break` or `continue`.", correct: false, rationale: "Incorrect, it supports both control statements." },
            { text: "It does not provide direct access to the index of the current element.", correct: true, },
            { text: "It is slower than a standard `for` loop.", correct: false, rationale: "Incorrect, performance is similar or often optimized." },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `sum`?",
        explanation: "The loop iterates over the elements: 1, 2, 3, 4. When the element is 3, `continue` skips the addition of 3. Sum: $1 + 2 + 4 = 7$.",
        answers: [
            { text: "10", correct: false, rationale: "Incorrect, 3 is skipped." },
            { text: "7", correct: true, rationale: "The loop iterates over 1, 2, 3, 4. When the value is 3, the `continue` statement skips the addition. Sum is $1 + 2 + 4 = 7$." },
            { text: "6", correct: false, rationale: "Incorrect, 4 is included." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, `continue` is valid." },
        ],
        codeSnippet: "int[] data = {1, 2, 3, 4};\nint sum = 0;\nfor (int x : data) {\n    if (x == 3) continue;\n    sum += x;\n}\nSystem.out.println(sum);"
    },
    {
        question: "Debugging: Why does the following code snippet result in a **compile-time error**?",
        explanation: "The enhanced `for` loop can only iterate over objects that implement `Iterable` (like collections) or arrays. The variable `i` is a primitive `int`, which is not iterable.",
        answers: [
            { text: "The variable `i` is a primitive and cannot be iterated over.", correct: true, },
            { text: "The colon symbol is used incorrectly.", correct: false, rationale: "Incorrect, correct syntax." },
            { text: "The variable `i` is not initialized.", correct: false, rationale: "Incorrect, it is initialized." },
            { text: "The loop body is empty.", correct: false, rationale: "Incorrect, empty bodies are allowed." },
        ],
        codeSnippet: "int i = 5;\nfor (int x : i) { ... } // Error line"
    },
    {
        question: "What is the type of the local variable used in an enhanced `for` loop iterating over a 2D array of `String[][]`?",
        explanation: "A 2D array is an array of 1D arrays. The enhanced loop iterates over the elements of the outer array. The element type is a 1D array of strings (`String[]`).",
        answers: [
            { text: "String", correct: false, rationale: "Incorrect, the outer loop iterates over the rows." },
            { text: "String[]", correct: true, },
            { text: "String[][]", correct: false, rationale: "Incorrect, the element is not the 2D array itself." },
            { text: "Object", correct: false, rationale: "Incorrect, the type is specific." },
        ],
        codeSnippet: "String[][] matrix = new String[2][2];\nfor (TYPE row : matrix) { ... }"
    },
    {
        question: "Output Prediction: What is the final state of the array `data` after the loop completes?",
        explanation: "The enhanced `for` loop iterates over *copies* of the array elements (primitives). Changing the local variable `x` only changes the copy, not the original array element. The array remains unchanged.",
        answers: [
            { text: "{2, 3, 4}", correct: false, rationale: "Incorrect, only the copy is changed." },
            { text: "{1, 2, 3}", correct: true, },
            { text: "{0, 0, 0}", correct: false, rationale: "Incorrect, the array starts at 1." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid syntax." },
        ],
        codeSnippet: "int[] data = {1, 2, 3};\nfor (int x : data) {\n    x++;\n}\n// What is data[0], data[1], data[2]?"
    },
    {
        question: "What is the result of using a `break` statement inside an enhanced `for` loop?",
        explanation: "The `break` statement terminates the nearest enclosing loop structure. In this case, it immediately exits the enhanced `for` loop and continues execution after the loop body.",
        answers: [
            { text: "It causes an `UnsupportedOperationException`.", correct: false, rationale: "Incorrect, `break` is fully supported." },
            { text: "It immediately terminates the loop.", correct: true, },
            { text: "It skips the current element and moves to the next one.", correct: false, rationale: "Incorrect, this is `continue`." },
            { text: "It requires a label to function.", correct: false, rationale: "Incorrect, unlabeled `break` works for the nearest loop." },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `count`?",
        explanation: "The loop iterates 3 times. $x=10$: $10\%2 \ne 0$ (false). `count` is $1$. $x=20$: $20\%2 \ne 0$ (false). `count` is $2$. $x=31$: $31\%2 \ne 0$ (true). `continue` skips count increment. Final count is 2.",
        answers: [
            { text: "3", correct: false, rationale: "Incorrect, the increment is skipped once." },
            { text: "2", correct: true, rationale: "The loop runs for all three elements. The `continue` executes when $x=31$, skipping the increment. The increment happens only for $x=10$ and $x=20$." },
            { text: "1", correct: false, rationale: "Incorrect, it runs twice." },
            { text: "0", correct: false, rationale: "Incorrect, it runs." },
        ],
        codeSnippet: "int[] nums = {10, 20, 31};\nint count = 0;\nfor (int x : nums) {\n    if (x % 2 != 0) continue;\n    count++;\n}\nSystem.out.println(count);"
    },
    {
        question: "Which of the following data structures can be used directly as the target of an enhanced `for` loop?",
        explanation: "The target must either be a primitive array, an object array, or an implementation of `java.lang.Iterable` (which `ArrayList` is).",
        answers: [
            { text: "`java.util.Map`", correct: false, rationale: "Incorrect, Map is not directly iterable (its keySet or entrySet is)." },
            { text: "A primitive `int` variable.", correct: false, rationale: "Incorrect, not iterable." },
            { text: "`java.util.ArrayList`", correct: true, },
            { text: "`java.io.File`", correct: false, rationale: "Incorrect, not iterable." },
        ]
    },
    {
        question: "Debugging: How can you modify an element in a primitive array (`int[]`) using a loop construct without relying on the index `i`?",
        explanation: "Since the enhanced `for` loop uses copies of primitives, you must use a standard `for` loop to access the array via its index (`data[i]`) to modify the element itself.",
        answers: [
            { text: "Use an enhanced `for` loop and cast the local variable to the array element.", correct: false, rationale: "Incorrect, casting doesn't change the element." },
            { text: "Use a standard `for` loop to access and assign `data[i] = newValue;`.", correct: true, },
            { text: "Use the `continue` statement to jump to the next element.", correct: false, rationale: "Incorrect, `continue` only affects control flow." },
            { text: "It is impossible to modify a primitive array without the index.", correct: false, rationale: "Incorrect, the standard `for` loop is the solution." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following nested enhanced `for` loop?",
        explanation: "Outer loop iterates rows (A, B). Inner loop iterates elements (a, b). It prints: `A a` (break), `B a` (break). The inner `break` exits only the inner loop. The output is $A \ a \ B \ a$.",
        answers: [
            { text: "A a B b", correct: false, rationale: "Incorrect, the inner loop breaks after the first element." },
            { text: "A a B a", correct: true, rationale: "The inner loop breaks immediately after the first element is printed, causing the outer loop to start the next iteration immediately." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid syntax." },
            { text: "A b B a", correct: false, rationale: "Incorrect, the first element is printed first." },
        ],
        codeSnippet: "String[][] data = {{\"a\", \"b\"}, {\"a\", \"b\"}};\nfor (String[] row : data) {\n    System.out.print(row[0] + \" \");\n    for (String element : row) {\n        System.out.print(element + \" \");\n        break;\n    }\n}"
    },

    // --- IV. Comparison and Advanced Control Flow (Q36-Q50) ---
    {
        question: "Which loop construct is the **least** appropriate choice when the number of iterations is known and a fixed counter is needed?",
        explanation: "The standard `for` loop explicitly groups the initialization, condition, and update expressions, making it the idiomatic choice for fixed, counter-based iteration.",
        answers: [
            { text: "Standard `for` loop", correct: false, rationale: "Incorrect, this is the most appropriate." },
            { text: "Enhanced `for` loop", correct: false, rationale: "Incorrect, this is for iteration, not counter." },
            { text: "`while` loop", correct: true, rationale: "While loops can achieve this, but the `for` loop is better because it isolates the control logic." },
            { text: "`do/while` loop", correct: false, rationale: "Incorrect, similar to `while`." },
        ]
    },
    {
        question: "When is a **labeled** `break` required instead of an unlabeled `break`?",
        explanation: "A labeled `break` is necessary to exit a loop that is *not* the innermost loop. It allows the flow to skip one or more enclosing loops and continue execution outside the labeled loop.",
        answers: [
            { text: "When exiting a `while` loop inside a `do/while` loop.", correct: false, rationale: "Incorrect, unlabeled break exits the immediate loop." },
            { text: "When exiting an inner loop to continue execution after the outer loop.", correct: true, },
            { text: "When the loop condition is always true.", correct: false, rationale: "Incorrect, the `break` itself is sufficient." },
            { text: "When using `break` inside a `switch` statement.", correct: false, rationale: "Incorrect, `break` for `switch` is unlabeled." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following nested loop using a simple `break`?",
        explanation: "Outer loop: $i=0$. Inner loop: $j=0$ (prints $0 \ 0$), $j=1$ (break). Outer loop: $i=1$. Inner loop: $j=0$ (prints $1 \ 0$), $j=1$ (break). Outer loop: $i=2$. Loop terminates. Output: $0 \ 0 \ 1 \ 0$.",
        answers: [
            { text: "0 0 0 1 1 0 1 1", correct: false, rationale: "Incorrect, the inner loop breaks." },
            { text: "0 0 1 0", correct: true, },
            { text: "0 0", correct: false, rationale: "Incorrect, the outer loop continues." },
            { text: "2 2", correct: false, rationale: "Incorrect, related to loop termination." },
        ],
        codeSnippet: "for (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++) {\n        System.out.print(i + \" \" + j + \" \");\n        if (j == 0) continue;\n        if (j == 1) break;\n    }\n}"
    },
    {
        question: "In which scenario would a `while` loop be preferable over a `for` loop?",
        explanation: "When the number of iterations is not known beforehand and the loop continues based on an external condition (e.g., waiting for user input, reading from a stream), the `while` loop provides cleaner syntax.",
        answers: [
            { text: "When iterating a `List` of known size.", correct: false, rationale: "Incorrect, `for` or enhanced `for` is better." },
            { text: "When performing array initialization based on index.", correct: false, rationale: "Incorrect, standard `for` is better." },
            { text: "When the number of iterations is dependent on an external, non-counter variable (e.g., file stream status).", correct: true, },
            { text: "When guaranteed execution of the body at least once is required.", correct: false, rationale: "Incorrect, `do/while` is better." },
        ]
    },
    {
        question: "Output Prediction: What is the value of `i` printed by the loop?",
        explanation: "The loop condition is empty (infinite loop). $i$ is $0$, prints $0$, $i$ becomes $1$. `break` exits. The output is $0$ followed by the program continuing after the loop.",
        answers: [
            { text: "1", correct: false, rationale: "Incorrect, $i$ is printed before the increment." },
            { text: "0", correct: true, },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the `break` is executed." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid syntax." },
        ],
        codeSnippet: "int i = 0;\nfor (;;) {\n    System.out.println(i);\n    i++;\n    break;\n}"
    },
    {
        question: "What is the equivalent loop structure for an enhanced `for` loop (`for (Type element : iterable) { ... }`) using a standard `for` loop and an `Iterator`?",
        explanation: "The enhanced `for` loop is syntactic sugar that uses an underlying `Iterator` for Collections or simple index access for arrays. The standard implementation involves using the `hasNext()` and `next()` methods of the `Iterator`.",
        answers: [
            { text: "Standard `for` loop with index and `i < length`.", correct: false, rationale: "Incorrect, this is for arrays, not general iterables." },
            { text: "`while (true)` with a `break`.", correct: false, rationale: "Incorrect, `while` is not the same structure." },
            { text: "`while (iterator.hasNext()) { Type element = iterator.next(); ... }`", correct: true, },
            { text: "`do { Type element = iterator.next(); } while (iterator.hasNext())`", correct: false, rationale: "Incorrect, this would execute at least once, even if empty." },
        ]
    },
    {
        question: "Debugging: Which loop construct is most prone to the 'off-by-one' error (executing one too many or one too few times)?",
        explanation: "The standard `for` loop requires manual management of three components (initialization, condition, update), making it the most complex and thus the most common source of index/counter errors like off-by-one errors.",
        answers: [
            { text: "Enhanced `for` loop", correct: false, rationale: "Incorrect, it hides the index and counter logic." },
            { text: "Standard `for` loop", correct: true, },
            { text: "`do/while` loop", correct: false, rationale: "Incorrect, this usually results in execution count $\geq 1$ or $0$." },
            { text: "`while` loop", correct: false, rationale: "Incorrect, simpler than `for`." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the code snippet?",
        explanation: "$x$ starts at 0. 1st iteration: $0 < 5$ is true. $x$ is $1$. `break` executes, exiting the loop. Output is 1.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, $x$ is incremented." },
            { text: "1", correct: true, },
            { text: "5", correct: false, rationale: "Incorrect, the loop breaks immediately." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the `break` prevents the infinite loop." },
        ],
        codeSnippet: "int x = 0;\nwhile (x < 5) {\n    x++;\n    break;\n}\nSystem.out.println(x);"
    },
    {
        question: "Output Prediction: What is the final value of `count`?",
        explanation: "Outer loop: $i=0$ (runs), $i=1$ (runs), $i=2$ (terminates). Inner loop (for $i=0$): $j=0$ (prints $0$), $j=1$ (break). Inner loop (for $i=1$): $j=0$ (prints $1$), $j=1$ (break). The `count` is incremented after the inner loop: $i=0$ (count=1), $i=1$ (count=2). Final count is 2.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect, the loop runs." },
            { text: "1", correct: false, rationale: "Incorrect, the outer loop continues." },
            { text: "2", correct: true, },
            { text: "4", correct: false, rationale: "Incorrect, the inner loop breaks." },
        ],
        codeSnippet: "int count = 0;\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++) {\n        System.out.print(i);\n        if (j == 1) break;\n    }\n    count++;\n}\nSystem.out.println(count);"
    },
    {
        question: "Which of the following demonstrates the correct use of a **labeled continue** in nested loops to skip the remainder of the inner loop and jump to the update of the **outer** loop?",
        explanation: "The `continue` statement must reference the label of the loop whose next iteration is desired. `continue OUTER` skips the rest of the inner loop and jumps to the `i++` of the outer loop.",
        answers: [
            { text: "```java\nOUTER: for (...) { for (...) { if (condition) continue; } }\n```", correct: false, rationale: "Incorrect, this is unlabeled and applies to the inner loop." },
            { text: "```java\nOUTER: for (...) { for (...) { if (condition) continue OUTER; } }\n```", correct: true, },
            { text: "```java\nfor (...) { OUTER: for (...) { if (condition) continue OUTER; } }\n```", correct: false, rationale: "Incorrect, the label must be on the outer loop." },
            { text: "```java\nOUTER: for (...) { for (...) { if (condition) break OUTER; } }\n```", correct: false, rationale: "Incorrect, `break` exits the loop entirely." },
        ]
    },
    {
        question: "Output Prediction: What is the value of `x` when the loop terminates?",
        explanation: "1st iteration: $x=0$, prints $0$. $x$ becomes $1$. 2nd iteration: $x=1$, prints $1$. $x$ becomes $2$. 3rd iteration: $x=2$, prints $2$. $x$ becomes $3$. 4th iteration: $x=3$. `break` exits the loop. The `System.out.println(x)` after the loop prints the final value of $x$, which is 3.",
        answers: [
            { text: "2", correct: false, rationale: "Incorrect, $x$ is incremented before the break condition is met." },
            { text: "3", correct: true, },
            { text: "4", correct: false, rationale: "Incorrect, the loop breaks." },
            { text: "Infinite Loop", correct: false, rationale: "Incorrect, the `break` is executed." },
        ],
        codeSnippet: "int x = 0;\nwhile (true) {\n    System.out.println(x);\n    if (x == 2) break;\n    x++;\n}\nSystem.out.println(x);"
    },
    {
        question: "Debugging: In a `do/while` loop, where must the variable used in the condition be declared to avoid a compile-time error?",
        explanation: "The loop condition is evaluated *after* the `do` block. Therefore, the variable used in the condition must be visible (in scope) both inside the `do` block and at the `while` condition. It must be declared *before* the `do` statement.",
        answers: [
            { text: "Inside the `do` block.", correct: false, rationale: "Incorrect, the variable would be out of scope at the `while` condition." },
            { text: "Inside the `while` condition parenthesis.", correct: false, rationale: "Incorrect, this would be out of scope in the `do` block." },
            { text: "Before the `do` statement (in the surrounding scope).", correct: true, },
            { text: "It must be declared as a class instance variable.", correct: false, rationale: "Incorrect, local scope is sufficient." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following nested loops?",
        explanation: "Outer loop: $i=0$ (prints 0). Inner loop (for $j=0, 1$): $j=0$ (prints 0), $j=1$ (prints 1, $j++$ to 2, break). Outer loop: $i=1$ (prints 1). Inner loop (for $j=0, 1$): $j=0$ (prints 0), $j=1$ (prints 1, $j++$ to 2, break). The output is $0 \ 0 \ 1 \ 1 \ 0 \ 1$.",
        answers: [
            { text: "0 0 1 1 0 1", correct: true, },
            { text: "0 0 0 1 1 0 1 1", correct: false, rationale: "Incorrect, the inner loop breaks." },
            { text: "0 0 1", correct: false, rationale: "Incorrect, the outer loop continues." },
            { text: "2 2", correct: false, rationale: "Incorrect, related to loop termination." },
        ],
        codeSnippet: "for (int i = 0; i < 2; i++) {\n    System.out.print(i);\n    for (int j = 0; j < 2; j++) {\n        System.out.print(j);\n        if (j == 1) break;\n    }\n}"
    },
    {
        question: "If `continue` is used in the `do` block of a `do/while` loop, where does execution continue?",
        explanation: "The `continue` statement causes the control flow to jump immediately to the loop's update/condition checking mechanism. For a `do/while` loop, this means jumping directly to the `while (condition)` check.",
        answers: [
            { text: "To the `do` block for the next iteration.", correct: false, rationale: "Incorrect, it skips to the condition check." },
            { text: "To the statement immediately following the `do/while` loop.", correct: false, rationale: "Incorrect, this is `break`." },
            { text: "To the `while` condition check.", correct: true, },
            { text: "To the update expression of the loop variable.", correct: false, rationale: "Incorrect, there is no explicit update section like in a `for` loop." },
        ]
    },
    {
        question: "Output Prediction: What is the final value of `sum`?",
        explanation: "The loop runs 5 times ($i=1$ to $5$). When $i=3$, `break` exits the loop. The sum includes $i=1$ and $i=2$. Sum: $1 + 2 = 3$.",
        answers: [
            { text: "15", correct: false, rationale: "Incorrect, the loop breaks early." },
            { text: "12", correct: false, rationale: "Incorrect, the loop breaks early." },
            { text: "6", correct: false, rationale: "Incorrect, $i=3$ is not included." },
            { text: "3", correct: true, },
        ],
        codeSnippet: "int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    if (i == 3) break;\n    sum += i;\n}\nSystem.out.println(sum);"
    },

    // --- I. Method Creation, Overloading, and Return Values (Q1-Q15) ---
    {
        question: "Debugging: Which of the following method declarations is an example of **method overloading** that will result in a **compile-time error**?",
        explanation: "Method overloading relies on having a unique method signature, which includes the method name and the number and type of its parameters. Overloading **cannot** be achieved solely by changing the return type (Option D) or by changing only the access modifier.",
        answers: [
            { text: "public int calculate(int x, double y);", correct: false, rationale: "Valid overloading based on parameter types." },
            { text: "public void calculate(int x, int y);", correct: false, rationale: "Valid overloading based on parameter count/types." },
            { text: "private int calculate(int x, int y, int z);", correct: false, rationale: "Valid overloading based on parameter count." },
            { text: "public double calculate(int x);", correct: true, rationale: "If `calculate(int x)` already exists, this is invalid overloading because only the return type changed." },
        ],
        codeSnippet: "public int calculate(int x);\npublic double calculate(int x); // Error"
    },
    {
        question: "Output Prediction: What is the output of the following method call?",
        explanation: "The compiler chooses the most specific method signature available. `10` is an `int`. The only signature that exactly matches `int` is `method(int i)`. The `long` and `Integer` methods would be considered only if `int` was not available or if `int` was implicitly promoted/boxed.",
        answers: [
            { text: "Executing method(long)", correct: false, rationale: "Long is less specific than int for a given integer literal." },
            { text: "Executing method(int)", correct: true, },
            { text: "Executing method(Integer)", correct: false, rationale: "Integer requires auto-boxing, which is lower priority than matching the primitive type." },
            { text: "Compilation Error", correct: false, rationale: "The compiler finds a match." },
        ],
        codeSnippet: "void method(int i) { ... } \nvoid method(long l) { ... } \nvoid method(Integer I) { ... } \n// Call: method(10);"
    },
    {
        question: "Which statement is true regarding method return values in Java?",
        explanation: "The `return` statement immediately terminates the execution of the method and returns control to the calling method, optionally with a value.",
        answers: [
            { text: "A method must always return a value, even if it is `void`.", correct: false, rationale: "Incorrect, `void` methods return nothing." },
            { text: "A method can return multiple values if they are wrapped in an `Object` array.", correct: false, rationale: "Incorrect, Java methods return a single object or primitive." },
            { text: "The `return` statement immediately terminates method execution.", correct: true, },
            { text: "If a method is declared to return `Object`, it can return a primitive type directly (without boxing).", correct: false, rationale: "Incorrect, primitives must be auto-boxed into wrapper objects." },
        ]
    },
    {
        question: "What is the primary purpose of the `void` return type in a method signature?",
        explanation: "The `void` keyword indicates that the method performs an action but does not return any data to the caller.",
        answers: [
            { text: "To indicate the method is intended for recursion.", correct: false, rationale: "Incorrect, recursion is unrelated." },
            { text: "To signify that the method does not return a value.", correct: true, },
            { text: "To mark the method as a constructor.", correct: false, rationale: "Incorrect, constructors have no return type." },
            { text: "To restrict the method to local class access only.", correct: false, rationale: "Incorrect, access modifiers handle access." },
        ]
    },
    {
        question: "Debugging: Why does the following method result in a **compile-time error**?",
        explanation: "The method is declared to return an `int`. The code path that executes the `else` block (when `x` is not greater than 5) does not contain a `return` statement, meaning the compiler cannot guarantee that a value will always be returned.",
        answers: [
            { text: "The `if` block must contain a `return` statement.", correct: false, rationale: "Incorrect, it does have a return." },
            { text: "The method signature must include a checked exception.", correct: false, rationale: "Incorrect, exceptions are unrelated." },
            { text: "The compiler cannot guarantee that all code paths will return an `int` value (the `else` block is missing a return).", correct: true, },
            { text: "The variable `x` is out of scope inside the method.", correct: false, rationale: "Incorrect, it is a method parameter." },
        ],
        codeSnippet: "public int getValue(int x) {\n    if (x > 5) {\n        return 10;\n    }\n    // Error: Missing return here\n}"
    },
    {
        question: "Given a class `Parent` and a class `Child extends Parent`, which method signature in `Child` is a valid example of **method overloading** of `public void process(int a)`?",
        explanation: "Overloading requires a change in the parameter list. Option B changes the parameter type from `int` to `double`, creating a unique signature for overloading. Option A is overriding, not overloading.",
        answers: [
            { text: "public void process(int b)", correct: false, rationale: "Incorrect, only parameter name changes, not type. Same signature." },
            { text: "public void process(double d)", correct: true, },
            { text: "public int process(int a)", correct: false, rationale: "Incorrect, only return type changes. Same signature, so error." },
            { text: "private void process(int a)", correct: false, rationale: "Incorrect, only access modifier changes. Same signature, so error." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the code snippet?",
        explanation: "The compiler executes the method call `method(null)`. `null` can be matched by any non-primitive reference type. Between `String` and `Object`, `String` is the more specific type (since `String` extends `Object`). The specific method is chosen.",
        answers: [
            { text: "String", correct: true, },
            { text: "Object", correct: false, rationale: "String is more specific than Object." },
            { text: "Compilation Error", correct: false, rationale: "The compiler chooses the most specific match." },
            { text: "Runtime Error (NullPointerException)", correct: false, rationale: "NPE occurs inside the method, not during signature resolution." },
        ],
        codeSnippet: "void method(String s) { System.out.println(\"String\"); } \nvoid method(Object o) { System.out.println(\"Object\"); } \n// Call: method(null);"
    },
    {
        question: "Which type of method is explicitly allowed to omit the return type in its signature?",
        explanation: "Constructors are special methods used for object initialization. They are the only 'method-like' structures that do not have an explicit return type (not even `void`), as they implicitly return an instance of the class itself.",
        answers: [
            { text: "Private methods", correct: false, rationale: "Incorrect, must have a return type." },
            { text: "Static methods", correct: false, rationale: "Incorrect, must have a return type." },
            { text: "Constructors", correct: true, },
            { text: "Abstract methods", correct: false, rationale: "Incorrect, must have a return type." },
        ]
    },
    {
        question: "In the context of method invocation, what does 'pass-by-value' mean in Java for a primitive type variable?",
        explanation: "Pass-by-value means that a copy of the actual value of the primitive variable is passed to the method. Any changes to the parameter inside the method do not affect the original variable in the caller.",
        answers: [
            { text: "A copy of the variable's reference is passed.", correct: false, rationale: "Incorrect, this applies to objects." },
            { text: "A copy of the primitive variable's value is passed, and changes in the method do not affect the original.", correct: true, },
            { text: "The original variable is directly passed and can be modified.", correct: false, rationale: "Incorrect, Java is strictly pass-by-value." },
            { text: "The variable is boxed into a wrapper class before being passed.", correct: false, rationale: "Incorrect, primitive types are passed directly." },
        ]
    },
    {
        question: "In the context of method invocation, what does 'pass-by-value' mean in Java for an object reference variable?",
        explanation: "A copy of the object reference (the address pointing to the object on the Heap) is passed. Both the original variable and the method parameter point to the *same* object, so changes to the object's state (its fields) are reflected outside the method. ",
        answers: [
            { text: "The entire object is copied and passed.", correct: false, rationale: "Incorrect, the object itself is not copied." },
            { text: "The object's reference is passed by value (a copy of the address), allowing the object's fields to be modified.", correct: true, },
            { text: "The original reference variable itself can be reassigned to a new object, affecting the caller's variable.", correct: false, rationale: "Incorrect, the reassignment of the parameter does not affect the caller's reference variable." },
            { text: "Java uses pass-by-reference for objects, not pass-by-value.", correct: false, rationale: "Incorrect, Java is strictly pass-by-value." },
        ]
    },
    {
        question: "Output Prediction: What are the values of `x` and `data[0]` after the method call?",
        explanation: "1. `x` (primitive) is passed by value. `paramX++` changes the *copy* inside the method, not the original `x`. 2. `data` (object reference) is passed by value (copy of the reference). `paramData[0] = 99` modifies the *single* array object on the Heap. The reassignment `paramData = new int[]{100}` only changes the local copy of the reference and has no effect on the caller's `data` reference. ",
        answers: [
            { text: "x: 5, data[0]: 99", correct: true, },
            { text: "x: 6, data[0]: 99", correct: false, rationale: "Incorrect, primitive changes are not seen." },
            { text: "x: 5, data[0]: 100", correct: false, rationale: "Incorrect, reassignment of the parameter is local." },
            { text: "x: 6, data[0]: 100", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "public void modify(int paramX, int[] paramData) {\n    paramX++;\n    paramData[0] = 99;\n    paramData = new int[]{100}; // Local reassignment\n}\n// Caller: int x = 5; int[] data = {1, 2};\n// call modify(x, data);"
    },
    {
        question: "Which of the following method declarations is **not** valid in a public class named `MyClass`?",
        explanation: "Java does not allow defining methods with the same name and parameter list but different return types (Option C). This is ambiguous for the compiler and is invalid overloading.",
        answers: [
            { text: "public static void main(String[] args);", correct: false, rationale: "Valid main method." },
            { text: "public MyClass(int a);", correct: false, rationale: "Valid constructor." },
            { text: "private int getVal(int a); public String getVal(int a);", correct: true, rationale: "Invalid overloading. Only the return type and access modifier differ." },
            { text: "public final double calculate(double d);", correct: false, rationale: "Valid method." },
        ]
    },
    {
        question: "What happens if a `void` method contains a `return;` statement?",
        explanation: "A `return;` statement in a `void` method is legal. It serves to exit the method immediately at that point, without returning any value.",
        answers: [
            { text: "A compile-time error occurs.", correct: false, rationale: "Incorrect, it is valid syntax." },
            { text: "The method returns `null`.", correct: false, rationale: "Incorrect, `void` returns no value." },
            { text: "The method exits immediately, and execution continues in the caller.", correct: true, },
            { text: "It causes an infinite loop.", correct: false, rationale: "Incorrect, related to control flow." },
        ]
    },
    {
        question: "Given two methods `m1(int a)` and `m2(Integer a)`, which statement is true about their invocation with an `int` variable `x`?",
        explanation: "The compiler prefers the method with the primitive parameter (`int`) as it is a direct match, avoiding the cost and complexity of auto-boxing (`int` to `Integer`).",
        answers: [
            { text: "The call `m1(x)` is preferred because it avoids auto-boxing.", correct: true, },
            { text: "The call `m2(x)` is preferred because `Integer` is an object.", correct: false, rationale: "Incorrect, primitive match is higher priority." },
            { text: "A compile-time error occurs due to ambiguous method calls.", correct: false, rationale: "Incorrect, `m1` is a better match." },
            { text: "The method chosen depends on whether the class uses generics.", correct: false, rationale: "Incorrect, unrelated to method resolution." },
        ]
    },
    {
        question: "When a method parameter is declared as `final`, what restriction does this impose?",
        explanation: "The `final` keyword applied to a local variable (including a method parameter) means its value (or the reference it holds) cannot be reassigned after initialization. However, if the parameter is an object reference, the object's *contents* can still be changed.",
        answers: [
            { text: "The method cannot modify the fields of the object passed.", correct: false, rationale: "Incorrect, object fields can still be changed." },
            { text: "The method cannot reassign the parameter variable to a new value/reference.", correct: true, },
            { text: "The parameter must be a primitive type.", correct: false, rationale: "Incorrect, works for both primitives and objects." },
            { text: "The class containing the method cannot be inherited.", correct: false, rationale: "Incorrect, this relates to a `final` class." },
        ]
    },

    // --- II. Static, Constructors, and Access Modifiers (Q16-Q35) ---
    {
        question: "Which of the following statements about `static` methods is **false**?",
        explanation: "`static` methods belong to the class, not an instance. They cannot access instance variables (non-static fields) directly because there is no guarantee that an instance exists when the static method is called. ",
        answers: [
            { text: "`static` methods are called using the class name.", correct: false, rationale: "True, usually called via `ClassName.method()`." },
            { text: "`static` methods can be overloaded but not overridden.", correct: false, rationale: "True, they can be hidden but not overridden." },
            { text: "`static` methods can directly access non-static instance variables.", correct: true, rationale: "False. They cannot access instance variables without an object reference." },
            { text: "`static` methods can only call other `static` methods directly.", correct: false, rationale: "True, they can call non-static methods via an object reference." },
        ]
    },
    {
        question: "In which scenario will the Java compiler automatically generate a **default constructor** for a class?",
        explanation: "The compiler only generates the implicit, public, no-argument default constructor if the programmer has not defined *any* constructor (default or user-defined) for the class.",
        answers: [
            { text: "If the class is defined as `final`.", correct: false, rationale: "Incorrect, `final` is unrelated." },
            { text: "If the programmer does not define any constructors, regardless of access level.", correct: true, },
            { text: "If the class contains only `static` methods.", correct: false, rationale: "Incorrect, unrelated to constructors." },
            { text: "If the class extends another class.", correct: false, rationale: "Incorrect, still needs a constructor." },
        ]
    },
    {
        question: "What is the primary difference between a **default constructor** and a **user-defined constructor** that takes no arguments?",
        explanation: "The default constructor is *implicitly* generated by the compiler only if no other constructors exist. A user-defined no-argument constructor is explicitly coded by the developer and prevents the compiler from generating the default one.",
        answers: [
            { text: "The default constructor is `private`; the user-defined is `public`.", correct: false, rationale: "Incorrect, the default is always public." },
            { text: "The default constructor calls the superclass constructor; the user-defined one does not.", correct: false, rationale: "Incorrect, both implicitly call `super()`." },
            { text: "The default constructor is compiler-generated (implicit); the user-defined one is programmer-written (explicit).", correct: true, },
            { text: "The default constructor must use the `this()` keyword.", correct: false, rationale: "Incorrect, `this()` is for constructor chaining." },
        ]
    },
    {
        question: "Debugging: Why does the following code snippet result in a **compile-time error**?",
        explanation: "The programmer has defined a constructor (`MyClass(int a)`). This prevents the compiler from generating the default no-argument constructor. The line `MyClass obj = new MyClass();` attempts to call the default constructor, which no longer exists.",
        answers: [
            { text: "The class field `value` is not initialized.", correct: false, rationale: "Incorrect, default initialization handles this." },
            { text: "The defined constructor is private.", correct: false, rationale: "Incorrect, the constructor is public." },
            { text: "The default no-argument constructor is implicitly removed because a parameterized constructor was defined.", correct: true, },
            { text: "The constructor must call `super()` explicitly.", correct: false, rationale: "Incorrect, `super()` is called implicitly." },
        ],
        codeSnippet: "public class MyClass {\n    public int value;\n    public MyClass(int a) { this.value = a; }\n}\n// Call: MyClass obj = new MyClass(); // Error line"
    },
    {
        question: "What is the most restrictive access modifier in Java, and what is its scope?",
        explanation: "`private` is the most restrictive. It limits access to members (fields and methods) strictly within the defining class itself.",
        answers: [
            { text: "`protected`: within the package and all subclasses.", correct: false, rationale: "Incorrect, `protected` is wider scope." },
            { text: "Default (package-private): within the defining package only.", correct: false, rationale: "Incorrect, Default is wider scope." },
            { text: "`private`: only within the defining class.", correct: true, },
            { text: "`static`: only within the class, but accessible via the class name.", correct: false, rationale: "Incorrect, `static` is unrelated to access control." },
        ]
    },
    {
        question: "Which of the following class members can legally be declared using the `private` access modifier?",
        explanation: "`private` can be applied to fields, methods, and nested classes/interfaces to restrict their access to the enclosing class only. Outer/top-level classes cannot be private.",
        answers: [
            { text: "Outer class and its fields.", correct: false, rationale: "Incorrect, outer classes cannot be private." },
            { text: "Constructors and methods.", correct: true, },
            { text: "Abstract methods and interfaces.", correct: false, rationale: "Incorrect, abstract methods/interfaces must be accessible for implementation." },
            { text: "Local variables within a method.", correct: false, rationale: "Incorrect, local variables have no access modifier." },
        ]
    },
    {
        question: "What access level does a member have if no explicit access modifier is provided?",
        explanation: "Omitting the access modifier results in **package-private** (or default) access, meaning the member is accessible only to classes within the same Java package.",
        answers: [
            { text: "The member is public.", correct: false, rationale: "Incorrect, public requires the keyword." },
            { text: "The member is private.", correct: false, rationale: "Incorrect, private requires the keyword." },
            { text: "The member is package-private (default access).", correct: true, },
            { text: "The member is protected.", correct: false, rationale: "Incorrect, protected requires the keyword." },
        ]
    },
    {
        question: "If a class member is declared as `protected`, which classes can access it?",
        explanation: "`protected` access allows access within the same package *or* by any subclass, regardless of the subclass's package.",
        answers: [
            { text: "Only subclasses in the same package.", correct: false, rationale: "Incorrect, any subclass can access it." },
            { text: "Only classes in the same package.", correct: false, rationale: "Incorrect, subclasses outside the package also can." },
            { text: "Any class in the same package, and any subclass (in any package).", correct: true, },
            { text: "Any class in the entire application.", correct: false, rationale: "Incorrect, this would be public access." },
        ]
    },
    {
        question: "What is the key principle of **encapsulation**?",
        explanation: "Encapsulation is the practice of bundling data (fields) and the methods that operate on that data together, and restricting direct access to the internal state, typically by making fields `private` and providing public getter/setter methods.",
        answers: [
            { text: "The ability to inherit properties from a superclass.", correct: false, rationale: "Incorrect, this is inheritance." },
            { text: "Restricting direct access to data by making fields `private` and providing controlled access via methods.", correct: true, },
            { text: "Defining multiple methods with the same name but different parameters.", correct: false, rationale: "Incorrect, this is overloading." },
            { text: "Treating different objects uniformly via a common interface.", correct: false, rationale: "Incorrect, this is polymorphism." },
        ]
    },
    {
        question: "To achieve **strong encapsulation** in a class, what is the best practice regarding its fields and accessor methods?",
        explanation: "Strong encapsulation requires hiding the internal state. This is done by making all fields `private` and exposing the data only through controlled, public getter and setter methods.",
        answers: [
            { text: "Declare all fields as `public` and all methods as `private`.", correct: false, rationale: "Incorrect, this exposes data directly." },
            { text: "Declare all fields as `protected` and provide only `public` methods.", correct: false, rationale: "Incorrect, `protected` allows package/subclass access." },
            { text: "Declare all fields as `private` and provide controlled access using `public` getter and setter methods.", correct: true, },
            { text: "Declare all fields as `final` and provide no methods.", correct: false, rationale: "Incorrect, this is immutability, not general encapsulation." },
        ]
    },
    {
        question: "What is the correct way to call another constructor in the same class from within a user-defined constructor (Constructor Chaining)?",
        explanation: "Constructor chaining within the same class is achieved using `this(...)`. It must be the very first statement in the calling constructor's body.",
        answers: [
            { text: "Use `super()` as the first statement.", correct: false, rationale: "Incorrect, `super()` calls the parent constructor." },
            { text: "Use `new ClassName(...)` to create a temporary object.", correct: false, rationale: "Incorrect, this creates a new object." },
            { text: "Use `this(...)` as the first statement.", correct: true, },
            { text: "Call the constructor method name directly.", correct: false, rationale: "Incorrect, this is invalid syntax." },
        ]
    },
    {
        question: "Debugging: Why will the following code snippet result in a **compile-time error**?",
        explanation: "In constructor chaining using `this()`, the call to `this(...)` must be the *very first* statement. Placing the `System.out.println` before it violates this rule.",
        answers: [
            { text: "The call to `this()` must match the signature of the other constructor exactly.", correct: false, rationale: "Incorrect, the signature matches." },
            { text: "The call to `this(...)` must be the very first statement in the constructor body.", correct: true, },
            { text: "A constructor cannot call another constructor in the same class.", correct: false, rationale: "Incorrect, chaining is allowed." },
            { text: "The `this()` call results in an infinite recursion.", correct: false, rationale: "Incorrect, the compiler catches the sequence error first." },
        ],
        codeSnippet: "public MyClass() {\n    System.out.println(\"A\");\n    this(10); // Error line\n}\npublic MyClass(int a) { /* ... */ }"
    },
    {
        question: "If a class has a `private` field, how can a subclass in the same package access it?",
        explanation: "`private` access is strictly limited to the class in which it is defined. Neither subclasses nor other classes in the same package can access it directly. Access must be through public/protected accessor methods provided by the superclass.",
        answers: [
            { text: "Directly, because they are in the same package.", correct: false, rationale: "Incorrect, `private` overrides package access." },
            { text: "Directly, because it is a subclass.", correct: false, rationale: "Incorrect, `private` is never inherited with direct access." },
            { text: "Only through public or protected accessor methods defined in the superclass.", correct: true, },
            { text: "Using the `super` keyword.", correct: false, rationale: "Incorrect, `super` doesn't bypass `private`." },
        ]
    },
    {
        question: "Which keyword must be used to declare a field that belongs to the class itself rather than to any specific instance of the class?",
        explanation: "The `static` keyword ensures that a field (or method) is shared across all instances of the class and exists even if no object of the class has been created.",
        answers: [
            { text: "`final`", correct: false, rationale: "Incorrect, `final` makes it a constant." },
            { text: "`private`", correct: false, rationale: "Incorrect, `private` restricts access." },
            { text: "`static`", correct: true, },
            { text: "`public`", correct: false, rationale: "Incorrect, `public` grants access." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "The `count` field is `static`, meaning it is shared. The loop executes three times, calling the constructor three times. Each constructor increments the shared `count`. The final value is 3.",
        answers: [
            { text: "1", correct: false, rationale: "Incorrect, the loop runs three times." },
            { text: "3", correct: true, },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid code." },
            { text: "0", correct: false, rationale: "Incorrect, the constructor runs." },
        ],
        codeSnippet: "public class Counter {\n    public static int count = 0;\n    public Counter() { count++; }\n}\n// In main:\nfor (int i = 0; i < 3; i++) {\n    new Counter();\n}\nSystem.out.println(Counter.count);"
    },
    {
        question: "Which statement is true about `static` initializer blocks?",
        explanation: "Static initializer blocks are used to initialize static fields. They are executed exactly once, the first time the class is loaded into the JVM.",
        answers: [
            { text: "They run every time an object of the class is created.", correct: false, rationale: "Incorrect, this is for instance blocks/constructors." },
            { text: "They run exactly once, when the class is first loaded by the JVM.", correct: true, },
            { text: "They run before the class's parent constructor.", correct: false, rationale: "Incorrect, they run before *any* constructor." },
            { text: "They can be overloaded.", correct: false, rationale: "Incorrect, they are blocks, not methods." },
        ]
    },
    {
        question: "If a static method is defined in a class, how can it be called?",
        explanation: "Static methods belong to the class. They can be called directly using the class name, or through an object reference (though the latter is discouraged as it is misleading).",
        answers: [
            { text: "Only using the class name (`ClassName.staticMethod()`).", correct: false, rationale: "Incorrect, object reference also works." },
            { text: "Only using an object reference (`obj.staticMethod()`).", correct: false, rationale: "Incorrect, class name is preferred." },
            { text: "Using either the class name or an object reference.", correct: true, },
            { text: "It must be called from within another static method.", correct: false, rationale: "Incorrect, can be called from anywhere." },
        ]
    },
    {
        question: "If a class has a public no-argument constructor and a private parameterized constructor, which statement is true about object creation?",
        explanation: "The public no-argument constructor is accessible to all code, allowing normal instantiation. The private constructor is only callable from within the class itself (e.g., from a factory method or the public constructor via `this()`).",
        answers: [
            { text: "Objects can only be created using the parameterized constructor.", correct: false, rationale: "Incorrect, the public constructor is available." },
            { text: "Objects can be created normally outside the class only using the no-argument constructor.", correct: true, },
            { text: "A compile-time error occurs because private constructors are disallowed.", correct: false, rationale: "Incorrect, private constructors are often used for Singleton patterns." },
            { text: "The class requires a factory method for instantiation.", correct: false, rationale: "Incorrect, the public constructor allows normal instantiation." },
        ]
    },
    {
        question: "Which design principle is primarily enforced by using private fields and public getters/setters?",
        explanation: "This pattern is the practical implementation of **encapsulation**, hiding the internal state and controlling modification/retrieval.",
        answers: [
            { text: "Inheritance", correct: false, rationale: "Incorrect, this is the 'is-a' relationship." },
            { text: "Polymorphism", correct: false, rationale: "Incorrect, this is the 'many forms' relationship." },
            { text: "Encapsulation", correct: true, },
            { text: "Abstraction", correct: false, rationale: "Incorrect, this is hiding implementation details." },
        ]
    },

    // --- III. Pass-by-Value & Scope Deep Dive (Q36-Q50) ---
    {
        question: "Output Prediction: What is the final value of `p.value` after the method call?",
        explanation: "The object reference (`p`) is passed by value (copy of the address). Inside the method, `p.value` is modified (`p.value = 99`), changing the field of the object pointed to by *both* references. However, the subsequent reassignment (`p = new Person(100)`) only changes the local method parameter `p` to point to a new object. The caller's `person` still points to the original object, whose value is 99.",
        answers: [
            { text: "5", correct: false, rationale: "Incorrect, the object was modified." },
            { text: "99", correct: true, },
            { text: "100", correct: false, rationale: "Incorrect, the reassignment was local to the method." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid code." },
        ],
        codeSnippet: "class Person { int value = 5; }\npublic void change(Person p) {\n    p.value = 99; // Change reflected outside\n    p = new Person(); // Local reassignment, not reflected outside\n}\n// Caller: Person person = new Person();\n// call change(person);\n// System.out.println(person.value);"
    },
    {
        question: "If an array of objects (`String[]`) is passed to a method, and the method changes the content of `arr[0]` to a new string, how is this reflected in the caller?",
        explanation: "The array reference is passed by value. The array object itself is mutable. Changing `arr[0]` modifies the shared array object on the Heap, so the change is visible to the caller.",
        answers: [
            { text: "The original array is unchanged because the reference was passed by value.", correct: false, rationale: "Incorrect, the content is changed." },
            { text: "The content change is visible because both references point to the same array object.", correct: true, },
            { text: "An `ArrayStoreException` occurs.", correct: false, rationale: "Incorrect, type is compatible." },
            { text: "Only the local array copy is affected.", correct: false, rationale: "Incorrect, the content change is seen." },
        ]
    },
    {
        question: "When a `final` primitive variable is passed to a method, what determines whether the method can modify the value?",
        explanation: "The `final` modifier on the original variable only prevents its reassignment. Since Java is pass-by-value for primitives, a copy is passed to the method. The method receives a copy and can change that copy (the parameter), but it cannot affect the original `final` variable.",
        answers: [
            { text: "The method can never modify the value because the original variable is `final`.", correct: false, rationale: "Incorrect, the method modifies a copy." },
            { text: "The method receives a copy, and the copy can be modified, but the original `final` variable remains unchanged.", correct: true, },
            { text: "The method can only modify the value if its parameter is also declared `final`.", correct: false, rationale: "Incorrect, the `final` on the parameter is irrelevant." },
            { text: "A compile-time error occurs because a `final` variable cannot be passed to a method.", correct: false, rationale: "Incorrect, passing is allowed." },
        ]
    },
    {
        question: "What is the primary benefit of making fields `static` and `final` (e.g., `public static final int CONSTANT`)?",
        explanation: "This combination creates a true **compile-time constant**. It is shared across all instances (`static`), its value cannot change (`final`), and its value is often inlined by the compiler, improving efficiency and ensuring consistency.",
        answers: [
            { text: "It allows the variable to be modified by any method in the class.", correct: false, rationale: "Incorrect, `final` prevents modification." },
            { text: "It creates a runtime constant that is unique to each object.", correct: false, rationale: "Incorrect, `static` means shared." },
            { text: "It defines a compile-time constant that is shared and immutable.", correct: true, },
            { text: "It prevents inheritance of the class.", correct: false, rationale: "Incorrect, unrelated to inheritance." },
        ]
    },
    {
        question: "Given a class with private fields and public accessor methods, if a getter method returns a mutable object (like a `List`), what encapsulation principle is being violated, and what should be done?",
        explanation: "Returning a mutable internal object reference (e.g., `List`, array) is a **representation exposure** problem. The caller can modify the internal state without using a controlled setter. The solution is to return a defensive copy or an immutable view of the object.",
        answers: [
            { text: "The principle of inheritance is violated; the object should be cast to `Object`.", correct: false, rationale: "Incorrect, unrelated to inheritance." },
            { text: "The principle of encapsulation (representation exposure) is violated; the getter should return a defensive copy or an immutable view.", correct: true, },
            { text: "The principle of polymorphism is violated; the method should be declared `final`.", correct: false, rationale: "Incorrect, unrelated to polymorphism." },
            { text: "No principle is violated, as the field itself remains private.", correct: false, rationale: "Incorrect, the reference allows modification." },
        ]
    },

    // --- I. Inheritance Basics and Benefits (Q1-Q5) ---
    {
        question: "What is the primary benefit of using inheritance in object-oriented programming?",
        explanation: "Inheritance allows subclasses to reuse the fields and methods of their superclass, reducing redundancy and improving code maintainability and organization. This is often referred to as 'code reuse'.",
        answers: [
            { text: "Enforcing data hiding and control.", correct: false, rationale: "Incorrect, this is encapsulation." },
            { text: "Allowing a single interface to be used for multiple data types.", correct: false, rationale: "Incorrect, this is polymorphism/abstraction." },
            { text: "Promoting code reuse and a logical hierarchy of types.", correct: true, },
            { text: "Defining compile-time constants.", correct: false, rationale: "Incorrect, this is related to `final` and `static`." },
        ]
    },
    {
        question: "In Java, what is the superclass of all other classes, whether declared explicitly or not?",
        explanation: "If a class does not explicitly extend another class, the Java compiler automatically makes it a direct subclass of `java.lang.Object`.",
        answers: [
            { text: "`java.lang.Root`", correct: false, rationale: "Incorrect class name." },
            { text: "`java.util.Super`", correct: false, rationale: "Incorrect class name." },
            { text: "`java.lang.Class`", correct: false, rationale: "Incorrect, this class is used to describe classes." },
            { text: "`java.lang.Object`", correct: true, },
        ]
    },
    {
        question: "Which keyword is used in Java to establish an inheritance relationship, specifying the parent class?",
        explanation: "The `extends` keyword is used in the class definition to denote that a class is inheriting from a superclass.",
        answers: [
            { text: "`implements`", correct: false, rationale: "Incorrect, this is for interfaces." },
            { text: "`inherits`", correct: false, rationale: "Incorrect, not a Java keyword." },
            { text: "`extends`", correct: true, },
            { text: "`super`", correct: false, rationale: "Incorrect, `super` is used for accessing parent members." },
        ]
    },
    {
        question: "What does it mean for Java to be a **single inheritance** language?",
        explanation: "Single inheritance means a class can inherit from (extend) only one direct superclass. Multiple inheritance of *implementation* is achieved through interfaces.",
        answers: [
            { text: "A class can only have one child class.", correct: false, rationale: "Incorrect, a class can have many children." },
            { text: "A class can only implement one interface.", correct: false, rationale: "Incorrect, a class can implement multiple interfaces." },
            { text: "A class can only inherit from one direct superclass.", correct: true, },
            { text: "All methods must be defined in the superclass.", correct: false, rationale: "Incorrect, unrelated." },
        ]
    },
    {
        question: "Which of the following is an accurate description of the **'is-a'** relationship in inheritance?",
        explanation: "Inheritance models the 'is-a' relationship. If `Dog` extends `Animal`, then a `Dog` *is an* `Animal` and can be treated as one. ",
        answers: [
            { text: "A class contains an object of another class.", correct: false, rationale: "Incorrect, this is composition ('has-a')." },
            { text: "An object is an instance of a class.", correct: false, rationale: "Incorrect, this is instantiation." },
            { text: "A subclass is a specialized version of its superclass.", correct: true, },
            { text: "A class implements the methods defined in an interface.", correct: false, rationale: "Incorrect, this is implementation." },
        ]
    },

    // --- II. Polymorphism and Method Overriding (Q6-Q20) ---
    {
        question: "What is **polymorphism** in the context of method invocation?",
        explanation: "Polymorphism ('many forms') allows a single method call to execute different code depending on the *actual type* of the object being referenced, which is determined at runtime (Dynamic Method Dispatch).",
        answers: [
            { text: "Using the same method name with different parameter lists.", correct: false, rationale: "Incorrect, this is method overloading." },
            { text: "The ability of a reference variable to hold objects of different types.", correct: false, rationale: "Incorrect, this is type compatibility." },
            { text: "Allowing a single method call to execute different implementations based on the object's runtime type.", correct: true, },
            { text: "Restricting access to class members.", correct: false, rationale: "Incorrect, this is encapsulation." },
        ]
    },
    {
        question: "Output Prediction: What will be the output of the method call `p.display()`?",
        explanation: "The reference type is `Parent`, but the object type is `Child`. In Java, method calls are resolved based on the **object's runtime type** (polymorphism). Since `Child` overrides `display()`, the `Child` implementation is executed.",
        answers: [
            { text: "Parent Display", correct: false, rationale: "Incorrect, method binding is dynamic based on object type." },
            { text: "Child Display", correct: true, },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, this is valid polymorphism." },
            { text: "Parent Child Display", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "class Parent { public void display() { System.out.println(\"Parent Display\"); } }\nclass Child extends Parent { public void display() { System.out.println(\"Child Display\"); } }\n// Call: Parent p = new Child(); p.display();"
    },
    {
        question: "Which statement is true about the method signature when **overriding** a method from a superclass?",
        explanation: "The signature (method name and parameter list) must be exactly the same. The return type must be the same or a covariant (subclass) type, and the access modifier must be the same or less restrictive (e.g., `protected` to `public`).",
        answers: [
            { text: "The method name must be different, but parameters can be the same.", correct: false, rationale: "Incorrect, this is overloading." },
            { text: "The parameter list must be the same, and the return type can be any type.", correct: false, rationale: "Incorrect, return type must be same or covariant." },
            { text: "The signature (name and parameter list) must be exactly the same.", correct: true, },
            { text: "The access modifier must be more restrictive than the superclass method.", correct: false, rationale: "Incorrect, must be less restrictive or the same." },
        ]
    },
    {
        question: "When a method in a subclass attempts to override a method in its superclass, but the signature differs, what is the result?",
        explanation: "If the signatures differ, the subclass method is treated as a completely **new, overloaded method** rather than an overridden method. The `@Override` annotation would fail compilation in this scenario.",
        answers: [
            { text: "A compile-time error occurs.", correct: false, rationale: "Incorrect, it's valid if not using `@Override`." },
            { text: "The method is treated as an overloaded method.", correct: true, },
            { text: "The method in the superclass is automatically deleted.", correct: false, rationale: "Incorrect, impossible." },
            { text: "A runtime exception occurs during dynamic dispatch.", correct: false, rationale: "Incorrect, resolved at compile time." },
        ]
    },
    {
        question: "What is the key difference between the **reference type** and the **object type** in a polymorphic assignment (`Parent p = new Child();`)?",
        explanation: "The **reference type** (`Parent`) determines *which methods can be called* (compile-time check). The **object type** (`Child`) determines *which method implementation runs* (runtime decision due to polymorphism).",
        answers: [
            { text: "Reference type determines the object's size; object type determines the method return type.", correct: false, rationale: "Incorrect." },
            { text: "Reference type determines the methods available at compile time; object type determines the method implementation at runtime.", correct: true, },
            { text: "Object type determines the fields available; reference type determines the constructors available.", correct: false, rationale: "Incorrect, constructors are not involved here." },
            { text: "They are always identical in a valid assignment.", correct: false, rationale: "Incorrect, this is the definition of polymorphism." },
        ]
    },
    {
        question: "Output Prediction: If the `Child` class does not override `getArea()`, what is the output of `p.getArea()`?",
        explanation: "Since the `Child` class does not override `getArea()`, the method invocation defaults to the implementation found in the **reference type**'s hierarchy, which is the `Parent` class. The method is resolved dynamically, but since the `Child` doesn't have it, the parent's method is called.",
        answers: [
            { text: "Parent Area", correct: true, },
            { text: "Child Area", correct: false, rationale: "Incorrect, the child method is missing." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, the method exists in the reference type's hierarchy." },
            { text: "Runtime Exception", correct: false, rationale: "Incorrect, this is standard inheritance." },
        ],
        codeSnippet: "class Parent { public void getArea() { System.out.println(\"Parent Area\"); } }\nclass Child extends Parent { /* No override of getArea */ }\n// Call: Parent p = new Child(); p.getArea();"
    },
    {
        question: "If a superclass method is declared as `final`, what restriction does this impose on a subclass?",
        explanation: "The `final` keyword on a method prevents any subclass from overriding that specific method, ensuring that its implementation remains consistent across the entire hierarchy.",
        answers: [
            { text: "The subclass cannot be extended further.", correct: false, rationale: "Incorrect, this applies to a `final` class." },
            { text: "The subclass cannot override the `final` method.", correct: true, },
            { text: "The superclass cannot access the method using `super`.", correct: false, rationale: "Incorrect, `super` is used by the subclass." },
            { text: "The method cannot be called from outside the superclass package.", correct: false, rationale: "Incorrect, access modifiers determine visibility." },
        ]
    },
    {
        question: "In method overriding, which access modifier is **not** permitted for the overriding method if the original superclass method was declared `public`?",
        explanation: "The overriding method must not impose stricter access rules. Since `public` is the least restrictive, any other access modifier (`protected`, default, `private`) would be more restrictive and result in a compile-time error.",
        answers: [
            { text: "`public`", correct: false, rationale: "Permitted (same access)." },
            { text: "`protected`", correct: true, rationale: "Not permitted (more restrictive)." },
            { text: "Default (package-private)", correct: true, rationale: "Not permitted (more restrictive)." },
            { text: "`private`", correct: true, rationale: "Not permitted (more restrictive)." },
        ],
        // Multiple correct answers are possible, but for a single-choice test, the intention is usually the most relevant restriction. In this context, any restricted one is the correct concept. Selecting the least restrictive incorrect option for a clear conceptual answer.
        correctAnswerRationale: "The overriding method must not restrict access. Since `public` is the least restrictive, any other modifier is an illegal restriction. Protected, Default, and Private are all illegal if the superclass method is public. Picking the most restrictive one commonly tested.",
    },
    {
        question: "What is the result if a subclass method has the same name and parameter list as a `static` method in the superclass?",
        explanation: "Static methods are bound at compile time and belong to the class, not the object. This scenario is called **method hiding**, not overriding. The behavior depends on the reference type.",
        answers: [
            { text: "A compile-time error due to ambiguous method signatures.", correct: false, rationale: "Incorrect, it's valid." },
            { text: "Method overriding occurs, and the subclass method is called polymorphically.", correct: false, rationale: "Incorrect, static methods cannot be overridden." },
            { text: "Method hiding occurs, and the method called depends on the reference type.", correct: true, },
            { text: "The superclass method is automatically deleted from the class hierarchy.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Output Prediction: What will the output of the method call `p.getValue()` be?",
        explanation: "The field `value` is not subject to polymorphism; it is resolved based on the **reference type** (compile-time). Since the reference type is `Parent`, the field from the `Parent` class is accessed.",
        answers: [
            { text: "10", correct: true, },
            { text: "20", correct: false, rationale: "Incorrect, fields are hidden, not overridden." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid code." },
            { text: "0", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "class Parent { int value = 10; }\nclass Child extends Parent { int value = 20; }\n// Call: Parent p = new Child(); System.out.println(p.value);"
    },
    {
        question: "If a class attempts to override a superclass method but changes the parameter list, what occurs?",
        explanation: "A change in the parameter list changes the method signature, resulting in method **overloading**. Both methods (super and sub) exist simultaneously in the subclass, and the compiler chooses based on the arguments passed.",
        answers: [
            { text: "Method hiding.", correct: false, rationale: "Incorrect, only applies to static methods/fields." },
            { text: "Method overriding.", correct: false, rationale: "Incorrect, signature must be the same." },
            { text: "Method overloading.", correct: true, },
            { text: "A runtime exception.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Which of the following is true regarding **Covariant Return Types** in method overriding?",
        explanation: "Covariant return types allow the overriding method to return a subclass of the type returned by the superclass method. This rule only applies to object types, not primitives.",
        answers: [
            { text: "The overriding method must return the exact same type as the overridden method.", correct: false, rationale: "Incorrect, covariant types are allowed." },
            { text: "The overriding method can return any type, provided it is an `Object`.", correct: false, rationale: "Incorrect, must be a subclass of the original return type." },
            { text: "The overriding method can return a subclass of the return type of the overridden method.", correct: true, },
            { text: "Covariant return types are only allowed for primitive return types.", correct: false, rationale: "Incorrect, only for reference types." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following method call?",
        explanation: "The field is resolved by the reference type (`Parent`'s field is `10`). The method is resolved by the object type (`Child`'s overridden method is called, which returns `20`). Output is `10` `20`.",
        answers: [
            { text: "10 10", correct: false, rationale: "Incorrect, method is overridden." },
            { text: "20 20", correct: false, rationale: "Incorrect, field access is by reference type." },
            { text: "10 20", correct: true, },
            { text: "20 10", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "class Parent { int value = 10; public int getValue() { return 10; } }\nclass Child extends Parent { int value = 20; public int getValue() { return 20; } }\n// Call: Parent p = new Child(); System.out.println(p.value + \" \" + p.getValue());"
    },
    {
        question: "If a subclass method has the exact same signature as a private superclass method, which statement is true?",
        explanation: "`private` methods are not inherited and thus cannot be overridden. The subclass method is considered an entirely new method unique to the subclass. Polymorphism does not apply.",
        answers: [
            { text: "Method overriding occurs, and the subclass method is called polymorphically.", correct: false, rationale: "Incorrect, private methods cannot be overridden." },
            { text: "The subclass method is treated as a completely new method.", correct: true, },
            { text: "A compile-time error occurs because private methods cannot be redeclared.", correct: false, rationale: "Incorrect, redeclaration is allowed." },
            { text: "The superclass method is hidden (method hiding).", correct: false, rationale: "Incorrect, hiding applies to static methods/fields." },
        ]
    },
    {
        question: "Which class members are NOT inherited by a subclass?",
        explanation: "Constructors are used specifically to initialize the object being created and are never inherited. `private` members are technically inherited but are not accessible directly by the subclass.",
        answers: [
            { text: "`public` methods and `protected` fields.", correct: false, rationale: "Incorrect, these are inherited." },
            { text: "`static` methods and `final` fields.", correct: false, rationale: "Incorrect, these are inherited/hiding." },
            { text: "Constructors and `private` members.", correct: true, },
            { text: "Instance variables and instance methods.", correct: false, rationale: "Incorrect, these are inherited." },
        ]
    },

    // --- III. Casting and Type Compatibility (Q21-Q30) ---
    {
        question: "In the assignment `Parent p = new Child();`, which direction of casting is implicit (automatic)?",
        explanation: "Casting a subclass reference to a superclass reference is called **upcasting**. It is always safe and implicit because the subclass is guaranteed to contain all members of the superclass.",
        answers: [
            { text: "Upcasting (Child to Parent): Implicit.", correct: true, },
            { text: "Downcasting (Parent to Child): Implicit.", correct: false, rationale: "Incorrect, Downcasting is explicit and checked at runtime." },
            { text: "Downcasting (Parent to Child): Explicit and checked at runtime.", correct: false, rationale: "Incorrect, upcasting is happening here." },
            { text: "Both directions require explicit casting.", correct: false, rationale: "Incorrect, upcasting is implicit." },
        ]
    },
    {
        question: "When is **explicit casting** (Downcasting) necessary?",
        explanation: "Downcasting is necessary when you have a superclass reference pointing to a subclass object, and you need to access members (methods/fields) defined *only* in the subclass. It requires explicit syntax and is checked at runtime.",
        answers: [
            { text: "When assigning a subclass reference to a superclass variable.", correct: false, rationale: "Incorrect, this is implicit upcasting." },
            { text: "When assigning a primitive type to its wrapper class.", correct: false, rationale: "Incorrect, this is auto-boxing." },
            { text: "When assigning a superclass reference to a subclass variable to access subclass-specific members.", correct: true, },
            { text: "When calling an overridden method.", correct: false, rationale: "Incorrect, polymorphism handles this automatically." },
        ]
    },
    {
        question: "Debugging: Why does the following code result in a **ClassCastException** at runtime?",
        explanation: "The reference `p` points to a `Parent` object (`new Parent()`). The explicit downcast to `Child` attempts to treat a `Parent` object as a `Child`. This is illegal because a `Parent` object does not contain all members of a `Child` object.",
        answers: [
            { text: "The downcasting syntax is incorrect.", correct: false, rationale: "Incorrect, syntax is fine." },
            { text: "The `Parent` object cannot be guaranteed to be a `Child` object at runtime.", correct: true, },
            { text: "The `Child` class must implement an interface.", correct: false, rationale: "Incorrect, unrelated." },
            { text: "The downcasting should use the `instanceof` operator first.", correct: false, rationale: "Incorrect, `instanceof` prevents the exception, but isn't the reason for the exception." },
        ],
        codeSnippet: "class Parent {}\nclass Child extends Parent {}\n// Code: Parent p = new Parent(); Child c = (Child) p; // Runtime Error line"
    },
    {
        question: "Output Prediction: What is the output of the following code snippet?",
        explanation: "The reference `p` is an `Object` reference pointing to a `String` object. The `instanceof` check confirms the object is an instance of `String`, allowing the explicit downcast to succeed without exception. The output is the string content.",
        answers: [
            { text: "Compilation Error", correct: false, rationale: "Incorrect, the cast is allowed." },
            { text: "Runtime Error (ClassCastException)", correct: false, rationale: "Incorrect, `instanceof` prevents it." },
            { text: "Hello", correct: true, },
            { text: "Object", correct: false, rationale: "Incorrect, the cast gives access to `String` methods." },
        ],
        codeSnippet: "Object p = \"Hello\";\nif (p instanceof String) {\n    String s = (String) p;\n    System.out.println(s);\n}"
    },
    {
        question: "Which of the following describes the behavior of the **`instanceof`** operator?",
        explanation: "The `instanceof` operator tests whether an object reference is an instance of a given class, interface, or array type, returning `true` or `false` (it returns `false` if the reference is `null`).",
        answers: [
            { text: "It performs a type conversion at compile time.", correct: false, rationale: "Incorrect, it's a runtime check/test." },
            { text: "It performs an explicit cast from a superclass to a subclass.", correct: false, rationale: "Incorrect, it's a check, not a cast." },
            { text: "It tests whether an object is an instance of a specified type, preventing ClassCastExceptions.", correct: true, },
            { text: "It is only used for comparing primitive types.", correct: false, rationale: "Incorrect, only used for object references." },
        ]
    },
    {
        question: "Given `Object o = new String(\"Hi\");`, what is the object type and reference type?",
        explanation: "The object created on the heap is a `String`. The variable that points to it is declared as `Object`. ",
        answers: [
            { text: "Object type: Object, Reference type: String", correct: false, rationale: "Incorrect." },
            { text: "Object type: String, Reference type: String", correct: false, rationale: "Incorrect." },
            { text: "Object type: String, Reference type: Object", correct: true, },
            { text: "Both are `java.lang.Class`", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Why does the expression `(Dog) animal.getName()` result in a **compile-time error**, assuming `animal` is an `Animal` reference?",
        explanation: "The method `getName()` returns a `String` (which is a `java.lang.Object`). It is impossible to cast a `String` object to a `Dog` object, even at compile time, because `String` and `Dog` are in separate, non-hierarchical branches (they are siblings under `Object`). The compiler recognizes this incompatible type conversion.",
        answers: [
            { text: "The `getName()` method is final.", correct: false, rationale: "Incorrect, unrelated to the error." },
            { text: "The cast is performed on the result of the method, and `String` is not a subclass of `Dog`.", correct: true, },
            { text: "The `animal` reference must be explicitly cast to `Dog` first.", correct: false, rationale: "Incorrect, the return type is the problem." },
            { text: "The cast should be placed before the method call: `((Dog)animal).getName()`.", correct: false, rationale: "Incorrect, not the primary error reason." },
        ]
    },
    {
        question: "Which of the following explicit casts results in a **runtime ClassCastException**?",
        explanation: "An array of `String` cannot be cast to an array of `Integer` because they are different types and the underlying element types are incompatible. The object created is a `String[]`, and it is not an `Integer[]`.",
        answers: [
            { text: "`Object[] obj = new String[10]; String[] s = (String[]) obj;`", correct: false, rationale: "Valid downcast." },
            { text: "`Object o = \"test\"; String s = (String) o;`", correct: false, rationale: "Valid downcast." },
            { text: "`String[] s = new String[10]; Integer[] i = (Integer[]) s;`", correct: true, },
            { text: "`Serializable s = \"test\"; String str = (String) s;`", correct: false, rationale: "Valid downcast (String implements Serializable)." },
        ]
    },
    {
        question: "If a method is overloaded in a superclass and overridden in a subclass, which method is called when using a superclass reference to a subclass object?",
        explanation: "Overloaded methods (same name, different parameters) are resolved at **compile time** based on the reference type and the arguments. Overridden methods are resolved at **runtime** based on the object type (polymorphism).",
        answers: [
            { text: "All method calls are resolved at runtime based on the object type.", correct: false, rationale: "Incorrect, overloading is compile-time." },
            { text: "The overloaded method is resolved at compile time; the overridden method is resolved at runtime.", correct: true, },
            { text: "Only the superclass methods are available.", correct: false, rationale: "Incorrect, polymorphism applies to overriding." },
            { text: "A compile-time error occurs due to signature conflict.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "What is the result of using the `instanceof` operator on a `null` reference (e.g., `null instanceof String`)?",
        explanation: "The `instanceof` operator is defined to always return `false` if the object reference being tested is `null`.",
        answers: [
            { text: "True.", correct: false, rationale: "Incorrect." },
            { text: "False.", correct: true, },
            { text: "A `NullPointerException` occurs.", correct: false, rationale: "Incorrect, the operator handles `null` gracefully." },
            { text: "A compile-time error occurs.", correct: false, rationale: "Incorrect." },
        ]
    },

    // --- IV. super and this Keywords (Q31-Q35) ---
    {
        question: "What is the correct use of the `super()` call within a subclass constructor?",
        explanation: "The `super()` call explicitly invokes a constructor of the immediate superclass. It must be the first statement within the subclass constructor to ensure the parent object is fully initialized before the subclass initialization begins.",
        answers: [
            { text: "To call any method in the superclass.", correct: false, rationale: "Incorrect, `super.method()` is used for methods." },
            { text: "To explicitly call a superclass constructor, and it must be the first statement.", correct: true, },
            { text: "To call any method or constructor in any ancestor class.", correct: false, rationale: "Incorrect, only the immediate superclass." },
            { text: "It is optional and can be placed anywhere in the constructor.", correct: false, rationale: "Incorrect, it's mandatory and must be first (or implicit)." },
        ]
    },
    {
        question: "Debugging: Why does the following subclass constructor result in a **compile-time error**?",
        explanation: "If a subclass constructor does not explicitly call `super(...)` or `this(...)`, the compiler automatically inserts an implicit no-argument `super()`. Since the `Parent` class only has a parameterized constructor (`Parent(int x)`), the compiler's implicit `super()` fails, causing an error.",
        answers: [
            { text: "The `super()` call must include parameters.", correct: true, rationale: "The parent class only has a parameterized constructor, so the implicit `super()` fails." },
            { text: "The subclass must override the superclass constructor.", correct: false, rationale: "Incorrect, constructors are not overridden." },
            { text: "The constructor must be declared private.", correct: false, rationale: "Incorrect, unrelated." },
            { text: "The `this()` call is missing.", correct: false, rationale: "Incorrect, `this()` and `super()` cannot be used together." },
        ],
        codeSnippet: "class Parent { public Parent(int x) {} }\nclass Child extends Parent {\n    public Child() { /* Error: Implicit super() fails */ }\n}"
    },
    {
        question: "What is the purpose of using `this.variableName` within an instance method?",
        explanation: "The `this` keyword refers to the current instance of the class. Using `this.` is necessary to resolve a naming conflict when a local variable or method parameter has the same name as an instance field.",
        answers: [
            { text: "To call a static method in the current class.", correct: false, rationale: "Incorrect, `this` is for instance access." },
            { text: "To invoke a constructor within the same class.", correct: false, rationale: "Incorrect, use `this(...)` for constructors." },
            { text: "To differentiate between a local variable/parameter and an instance field with the same name.", correct: true, },
            { text: "To explicitly call the parent class's instance method.", correct: false, rationale: "Incorrect, use `super.` for the parent." },
        ]
    },
    {
        question: "If both `this(...)` and `super(...)` exist in a constructor, what is the valid sequence of calls?",
        explanation: "A constructor can only contain one of these calls, and it must be the first statement. If `this(...)` is used, it chains to another constructor, and that chained constructor is responsible for invoking `super()`. They cannot both appear directly in the same constructor.",
        answers: [
            { text: "They can both appear, but `super(...)` must be first.", correct: false, rationale: "Incorrect, only one is allowed." },
            { text: "They can both appear, but `this(...)` must be first.", correct: false, rationale: "Incorrect, only one is allowed." },
            { text: "Only one can appear, and it must be the first statement in the constructor.", correct: true, },
            { text: "`super(...)` can be called after any line of code; `this(...)` must be first.", correct: false, rationale: "Incorrect, both must be first." },
        ]
    },
    {
        question: "When a subclass method calls `super.methodName()`, what determines which implementation is executed?",
        explanation: "The `super` keyword explicitly forces the invocation of the method implementation defined in the *immediate superclass*, bypassing any potential overriding that might exist in the current class.",
        answers: [
            { text: "The object's runtime type.", correct: false, rationale: "Incorrect, `super` bypasses runtime type." },
            { text: "The reference type of the variable used to call the method.", correct: false, rationale: "Incorrect, `super` bypasses the reference variable." },
            { text: "The implementation in the immediate superclass.", correct: true, },
            { text: "The implementation in the `Object` class.", correct: false, rationale: "Incorrect, only if the immediate superclass doesn't have it." },
        ]
    },

    // --- V. Abstract Classes and Interfaces (Q36-Q50) ---
    {
        question: "Which statement accurately describes an **abstract class** in Java?",
        explanation: "An abstract class may contain both implemented methods (concrete) and unimplemented methods (abstract). It cannot be instantiated directly and serves as a blueprint for concrete subclasses.",
        answers: [
            { text: "It must contain only `abstract` methods and no fields.", correct: false, rationale: "Incorrect, can have concrete methods and fields." },
            { text: "It can be instantiated, but only if all its methods are implemented.", correct: false, rationale: "Incorrect, cannot be instantiated." },
            { text: "It cannot be instantiated and can contain both abstract and concrete methods.", correct: true, },
            { text: "It can extend multiple classes.", correct: false, rationale: "Incorrect, Java only supports single implementation inheritance." },
        ]
    },
    {
        question: "What is the consequence if a concrete class inherits from an abstract class but fails to implement all abstract methods?",
        explanation: "If a subclass does not implement all inherited abstract methods, it itself must be declared `abstract`, forcing further subclasses to provide the missing implementation. ",
        answers: [
            { text: "A runtime error occurs when an object is created.", correct: false, rationale: "Incorrect, this is a compile-time issue." },
            { text: "A compile-time error occurs unless the subclass is also declared `abstract`.", correct: true, },
            { text: "The compiler provides default, empty implementations for the missing methods.", correct: false, rationale: "Incorrect, the compiler does not guess implementation." },
            { text: "The class is automatically converted to an interface.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Which of the following is an accurate statement about **interfaces** in Java (pre-Java 8)?",
        explanation: "Prior to Java 8, interfaces could only contain method declarations (which are implicitly `public abstract`) and constant fields (which are implicitly `public static final`).",
        answers: [
            { text: "Interfaces can contain instance fields (non-static, non-final).", correct: false, rationale: "Incorrect, fields are implicitly `public static final`." },
            { text: "A class can implement only one interface.", correct: false, rationale: "Incorrect, a class can implement multiple interfaces." },
            { text: "Interface methods are implicitly `public abstract` and contain no body.", correct: true, },
            { text: "Interfaces can define constructors.", correct: false, rationale: "Incorrect, interfaces cannot define constructors." },
        ]
    },
    {
        question: "What keywords are used to declare a class as adhering to an interface?",
        explanation: "The `implements` keyword is used in the class definition to declare that the class provides concrete definitions for all abstract methods defined in the interface(s).",
        answers: [
            { text: "`extends`", correct: false, rationale: "Incorrect, `extends` is for classes." },
            { text: "`abstract`", correct: false, rationale: "Incorrect, `abstract` is for classes/methods." },
            { text: "`implements`", correct: true, },
            { text: "`adopts`", correct: false, rationale: "Incorrect, not a Java keyword." },
        ]
    },
    {
        question: "Which statement is true about the fields declared in an **interface**?",
        explanation: "All fields in an interface are implicitly `public static final` (constants).",
        answers: [
            { text: "They can be any type, including `private` instance variables.", correct: false, rationale: "Incorrect, must be constants." },
            { text: "They must be initialized at the time of declaration.", correct: true, rationale: "Since they are `final`, they must be initialized immediately." },
            { text: "They are inherited by the implementing class and become instance variables.", correct: false, rationale: "Incorrect, they are static constants." },
            { text: "They can be modified by the implementing class.", correct: false, rationale: "Incorrect, they are `final`." },
        ]
    },
    {
        question: "In the expression `InterfaceA ref = new ConcreteClass();`, what restriction does the reference type `InterfaceA` impose?",
        explanation: "The reference type determines which methods can be called. Only methods explicitly declared in `InterfaceA` are accessible, even if `ConcreteClass` defines other methods or fields.",
        answers: [
            { text: "Only static methods of `ConcreteClass` can be called.", correct: false, rationale: "Incorrect." },
            { text: "Only methods declared in `InterfaceA` can be called.", correct: true, },
            { text: "Only fields declared in `ConcreteClass` can be accessed.", correct: false, rationale: "Incorrect." },
            { text: "No restrictions; all methods of `ConcreteClass` are accessible.", correct: false, rationale: "Incorrect, polymorphism limits access." },
        ]
    },
    {
        question: "What capability was added to Java 8 interfaces that blurred the line between abstract classes and interfaces?",
        explanation: "Java 8 introduced `default` methods, which provide implementation within the interface itself. This allows interfaces to evolve without breaking existing implementing classes.",
        answers: [
            { text: "Ability to define constructors.", correct: false, rationale: "Incorrect, still not allowed." },
            { text: "Ability to define instance variables.", correct: false, rationale: "Incorrect, still only constants." },
            { text: "Ability to define `default` and `static` methods with implementation bodies.", correct: true, },
            { text: "Ability to extend multiple classes.", correct: false, rationale: "Incorrect, still only single inheritance for implementation." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following polymorphic method call?",
        explanation: "The reference type is `Animal`, but the object type is `Dog`. The `makeSound()` method is overridden in `Dog`. Polymorphism ensures the `Dog` implementation runs.",
        answers: [
            { text: "Generic Animal Sound", correct: false, rationale: "Incorrect, overridden method is called." },
            { text: "Woof", correct: true, },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid polymorphism." },
            { text: "The object type is lost during assignment.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "abstract class Animal { abstract void makeSound(); }\nclass Dog extends Animal { void makeSound() { System.out.println(\"Woof\"); } }\n// Call: Animal a = new Dog(); a.makeSound();"
    },
    {
        question: "Which of the following classes is the only one that can define a method signature but not an implementation?",
        explanation: "A concrete class must implement all methods. An abstract class can have concrete methods. Only an interface (pre-Java 8 or for its abstract methods) defines a contract without providing an implementation.",
        answers: [
            { text: "A `final` class.", correct: false, rationale: "Incorrect, final classes must be concrete." },
            { text: "A concrete class.", correct: false, rationale: "Incorrect, concrete methods must have a body." },
            { text: "An `interface`.", correct: true, },
            { text: "A class with a `private` constructor.", correct: false, rationale: "Incorrect, unrelated to method bodies." },
        ]
    },
    {
        question: "If Class B implements Interface I, and Interface I extends Interface J, what is the valid inheritance/implementation relationship?",
        explanation: "Interfaces can extend other interfaces, establishing an inheritance hierarchy for the contract. Class B must implement all abstract methods from both I and J.",
        answers: [
            { text: "B inherits methods from I only.", correct: false, rationale: "Incorrect, B inherits all methods in the hierarchy." },
            { text: "B must implement all methods in I and all methods in J.", correct: true, },
            { text: "I must implement J's methods.", correct: false, rationale: "Incorrect, interfaces declare, not implement (pre-Java 8)." },
            { text: "B can only implement one of the interfaces.", correct: false, rationale: "Incorrect, B implements the entire chain." },
        ]
    },

    // --- I. Exception Types and Differentiation (Q1-Q10) ---
    {
        question: "What is the key differentiator between **Checked Exceptions** and **Unchecked Exceptions** in Java?",
        explanation: "Checked exceptions must be handled or declared (using `throws`) at compile time. Unchecked exceptions (RuntimeExceptions) and Errors are not checked at compile time and often represent programming errors.",
        answers: [
            { text: "Checked exceptions occur during runtime, unchecked occur during compile time.", correct: false, rationale: "Incorrect, all exceptions occur at runtime." },
            { text: "Checked exceptions must be handled or declared; unchecked exceptions are optional to handle.", correct: true, },
            { text: "Checked exceptions extend `Error`, unchecked exceptions extend `RuntimeException`.", correct: false, rationale: "Incorrect, checked extend `Exception` (but not `RuntimeException`)." },
            { text: "Unchecked exceptions can be caught by a `try-catch` block, checked exceptions cannot.", correct: false, rationale: "Incorrect, both can be caught." },
        ]
    },
    {
        question: "Which of the following is the direct superclass of all **Unchecked Exceptions** that developers commonly handle (excluding `Error`)?",
        explanation: "All standard unchecked exceptions (like `NullPointerException`, `IndexOutOfBoundsException`) are subclasses of `java.lang.RuntimeException`. ",
        answers: [
            { text: "`java.lang.Exception`", correct: false, rationale: "Incorrect, `Exception` is the parent of checked exceptions." },
            { text: "`java.lang.Throwable`", correct: false, rationale: "Incorrect, `Throwable` is the root, but `RuntimeException` is more specific." },
            { text: "`java.lang.Error`", correct: false, rationale: "Incorrect, `Error` is a separate, non-recoverable path." },
            { text: "`java.lang.RuntimeException`", correct: true, },
        ]
    },
    {
        question: "Which category of `Throwable` generally represents serious problems that an application should **not** try to catch and recover from?",
        explanation: "`Error` (e.g., `OutOfMemoryError`, `StackOverflowError`) indicates system-level, often non-recoverable, issues that are outside the scope of typical application handling.",
        answers: [
            { text: "Checked Exceptions", correct: false, rationale: "Incorrect, these are expected and recoverable." },
            { text: "Unchecked Exceptions (RuntimeExceptions)", correct: false, rationale: "Incorrect, these are programming errors but recoverable." },
            { text: "`Errors`", correct: true, },
            { text: "I/O Exceptions", correct: false, rationale: "Incorrect, I/O exceptions are checked exceptions." },
        ]
    },
    {
        question: "Which of the following common exceptions is a **Checked Exception**?",
        explanation: "`IOException` is a checked exception because I/O failures (file not found, network disconnect) are expected external conditions that the code must handle.",
        answers: [
            { text: "`NullPointerException`", correct: false, rationale: "Unchecked." },
            { text: "`ArithmeticException`", correct: false, rationale: "Unchecked." },
            { text: "`IOException`", correct: true, },
            { text: "`ArrayIndexOutOfBoundsException`", correct: false, rationale: "Unchecked." },
        ]
    },
    {
        question: "If a method throws a `RuntimeException`, what is required by the compiler?",
        explanation: "Runtime exceptions (unchecked) do not need to be declared using `throws` in the method signature, nor do they require a `try-catch` block, although handling them is often good practice.",
        answers: [
            { text: "The method must declare the exception using `throws`.", correct: false, rationale: "Incorrect, only checked exceptions require this." },
            { text: "The method must catch the exception using `try-catch`.", correct: false, rationale: "Incorrect, optional for unchecked." },
            { text: "Nothing is required; handling is optional.", correct: true, },
            { text: "The method must be declared `abstract`.", correct: false, rationale: "Incorrect, unrelated." },
        ]
    },
    {
        question: "What is the primary advantage of using exceptions for error handling over traditional error codes (e.g., returning -1)?",
        explanation: "Exceptions alter the normal program flow by propagating up the call stack until they are handled, separating error-handling logic from business logic. Error codes require constant checking in the business logic.",
        answers: [
            { text: "Exceptions are always faster to execute than returning error codes.", correct: false, rationale: "Incorrect, exception handling is typically slower." },
            { text: "Exceptions force separation of error-handling code from the normal business logic.", correct: true, },
            { text: "Exceptions allow a method to return both a valid result and an error state simultaneously.", correct: false, rationale: "Incorrect, they stop the normal flow." },
            { text: "Exceptions can only be generated by the JVM, not by the programmer.", correct: false, rationale: "Incorrect, programmers create and throw exceptions." },
        ]
    },
    {
        question: "Which class is the root of the Java exception and error hierarchy?",
        explanation: "The `Throwable` class is the superclass of both `Exception` and `Error`. ",
        answers: [
            { text: "`java.lang.Object`", correct: false, rationale: "Incorrect, `Throwable` is the direct root of the hierarchy." },
            { text: "`java.lang.Exception`", correct: false, rationale: "Incorrect, `Exception` extends `Throwable`." },
            { text: "`java.lang.RuntimeException`", correct: false, rationale: "Incorrect, `RuntimeException` extends `Exception`." },
            { text: "`java.lang.Throwable`", correct: true, },
        ]
    },
    {
        question: "If a method throws a checked exception, and the calling method catches it and then throws a `RuntimeException`, what is the effect on the original checked exception?",
        explanation: "The original checked exception is handled (caught). The caller is propagating a **new, different** exception, which is an unchecked exception. This is a common technique to 'wrap' a checked exception in an unchecked one.",
        answers: [
            { text: "The checked exception is now treated as unchecked.", correct: false, rationale: "Incorrect, the checked exception is replaced by the unchecked one." },
            { text: "The original checked exception is handled and replaced by a new unchecked exception.", correct: true, },
            { text: "The code will not compile due to the mixture of exception types.", correct: false, rationale: "Incorrect, valid code." },
            { text: "The unchecked exception must be declared in the method signature.", correct: false, rationale: "Incorrect, unchecked do not need declaration." },
        ]
    },
    {
        question: "Which exception type indicates an attempt to convert an object reference to a type that it is not an instance of in the inheritance hierarchy?",
        explanation: "`ClassCastException` is thrown at runtime during explicit downcasting when the object being cast is not an instance of the target type.",
        answers: [
            { text: "`IllegalStateException`", correct: false, rationale: "Incorrect, thrown when a method is called at an illegal or inappropriate time." },
            { text: "`TypeMismatchException`", correct: false, rationale: "Incorrect class name." },
            { text: "`ClassCastException`", correct: true, },
            { text: "`NoClassDefFoundError`", correct: false, rationale: "Incorrect, this is an `Error`." },
        ]
    },
    {
        question: "What type of error is caused by attempting to access an array element using an index that is negative or greater than or equal to the array size?",
        explanation: "`ArrayIndexOutOfBoundsException` is thrown, and it is a subclass of `RuntimeException`, making it an unchecked exception.",
        answers: [
            { text: "A checked exception: `InvalidIndexException`.", correct: false, rationale: "Incorrect class name/type." },
            { text: "An unchecked exception: `ArrayIndexOutOfBoundsException`.", correct: true, },
            { text: "An error: `OutOfMemoryError`.", correct: false, rationale: "Incorrect." },
            { text: "A checked exception: `IndexOutOfBoundsException`.", correct: false, rationale: "Incorrect, it's unchecked." },
        ]
    },

    // --- II. try-catch-finally Control Flow (Q11-Q25) ---
    {
        question: "Output Prediction: What is the output of the following `try-catch-finally` block?",
        explanation: "1. `try` block executes, prints 'A'. 2. `ArithmeticException` is thrown. 3. `try` block terminates, execution jumps to the matching `catch` block, prints 'B'. 4. The exception is handled, execution continues to `finally`, prints 'C'. 5. Execution finishes, prints 'D'.",
        answers: [
            { text: "A C D", correct: false, rationale: "Incorrect, misses the catch block." },
            { text: "A B C D", correct: true, },
            { text: "A B D", correct: false, rationale: "Incorrect, `finally` always runs." },
            { text: "A D", correct: false, rationale: "Incorrect, exception is thrown and handled." },
        ],
        codeSnippet: "System.out.println(\"A\");\ntry {\n    int result = 10 / 0; // Throws ArithmeticException\n    System.out.println(\"X\");\n} catch (ArithmeticException e) {\n    System.out.println(\"B\");\n} finally {\n    System.out.println(\"C\");\n}\nSystem.out.println(\"D\");"
    },
    {
        question: "Output Prediction: What is the output if the exception thrown is not caught by the provided `catch` block?",
        explanation: "1. `try` block executes, prints 'A'. 2. `NullPointerException` is thrown. 3. No matching `catch` block for `NPE` is found. 4. `finally` block executes, prints 'C'. 5. The unhandled exception is propagated up the call stack, terminating the program and printing the stack trace (but not 'D').",
        answers: [
            { text: "A C D", correct: false, rationale: "Incorrect, D is skipped due to termination." },
            { text: "A C (and stack trace)", correct: true, },
            { text: "A B C D", correct: false, rationale: "Incorrect, B is not executed." },
            { text: "Compilation Error", correct: false, rationale: "Incorrect, valid code." },
        ],
        codeSnippet: "System.out.println(\"A\");\ntry {\n    String s = null; s.length(); // Throws NullPointerException\n} catch (ArithmeticException e) {\n    System.out.println(\"B\");\n} finally {\n    System.out.println(\"C\");\n}\nSystem.out.println(\"D\");"
    },
    {
        question: "What is the primary role of the **`finally`** block?",
        explanation: "The `finally` block ensures that code for cleanup (e.g., closing resources like files or database connections) executes regardless of whether an exception was thrown or whether a `return` statement was executed in the `try` or `catch` blocks.",
        answers: [
            { text: "To catch any unchecked exceptions that occur.", correct: false, rationale: "Incorrect, `catch` handles exceptions." },
            { text: "To define code that executes only if no exception is thrown.", correct: false, rationale: "Incorrect, it executes regardless." },
            { text: "To define cleanup code that executes regardless of whether an exception occurred.", correct: true, },
            { text: "To force the program to terminate gracefully after an exception.", correct: false, rationale: "Incorrect, it doesn't force termination." },
        ]
    },
    {
        question: "If a `try` block contains a `return` statement, when will the `finally` block execute?",
        explanation: "The `finally` block executes immediately before the method returns to the caller, even if the `try` block exits early via a `return` statement.",
        answers: [
            { text: "The `finally` block will not execute because the method returns first.", correct: false, rationale: "Incorrect, `finally` always runs." },
            { text: "The `finally` block executes, and then the method returns.", correct: true, },
            { text: "A compile-time error occurs because `return` and `finally` are incompatible.", correct: false, rationale: "Incorrect, they are compatible." },
            { text: "The `finally` block executes only if an exception is thrown.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Debugging: What is the result if the `try` block attempts to call a method that throws a checked exception, but no `catch` block or `throws` declaration is present?",
        explanation: "Checked exceptions must be explicitly handled (`try-catch`) or declared (`throws`). Failing to do so for a checked exception results in a compile-time error.",
        answers: [
            { text: "A runtime exception occurs.", correct: false, rationale: "Incorrect, it's a compile-time error." },
            { text: "A compile-time error occurs.", correct: true, },
            { text: "The exception is silently ignored.", correct: false, rationale: "Incorrect, exceptions are never ignored without code." },
            { text: "The JVM automatically throws a `RuntimeException` instead.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Output Prediction: What is the value returned by the method?",
        explanation: "1. `try` block executes. `x` is set to 1. 2. `finally` block executes before the return. `x` is set to 2. 3. The return value is determined by the `try` block *before* the `finally` block modified `x` but *after* `finally` executed. The method returns 1.",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect." },
            { text: "1", correct: true, },
            { text: "2", correct: false, rationale: "Incorrect, the return value is captured before finally executes." },
            { text: "A runtime error occurs.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "public int getValue() {\n    int x = 0;\n    try {\n        x = 1;\n        return x;\n    } finally {\n        x = 2;\n    }\n}"
    },
    {
        question: "If the `finally` block throws a **new** unchecked exception while an exception from the `try` block is already propagating, which exception is seen by the caller?",
        explanation: "When a `finally` block throws an exception, it **masks** or suppresses any exception that originated in the `try` or `catch` blocks. The caller will only see the exception thrown by the `finally` block.",
        answers: [
            { text: "Both exceptions are seen in the stack trace.", correct: false, rationale: "Incorrect, the first is suppressed." },
            { text: "The exception from the `try` block is seen.", correct: false, rationale: "Incorrect, the `finally` exception masks it." },
            { text: "The exception thrown by the `finally` block is seen.", correct: true, },
            { text: "A compile-time error occurs.", correct: false, rationale: "Incorrect, this is valid but dangerous behavior." },
        ]
    },
    {
        question: "When using multiple `catch` blocks, what is the mandatory ordering constraint that must be followed?",
        explanation: "Catch blocks are evaluated in the order they appear. A more general exception (supertype) must appear *after* its more specific exceptions (subtypes). If `Exception` was placed first, it would catch all exceptions, and the compiler would flag the later, specific handlers as unreachable code.",
        answers: [
            { text: "The most general exception must appear first.", correct: false, rationale: "Incorrect, this causes unreachable code errors." },
            { text: "The most specific exception must appear first, followed by more general exceptions.", correct: true, },
            { text: "The order does not matter.", correct: false, rationale: "Incorrect, order is crucial." },
            { text: "Only unchecked exceptions can appear before checked exceptions.", correct: false, rationale: "Incorrect, type hierarchy is the only rule." },
        ]
    },
    {
        question: "Which code structure is valid for exception handling?",
        explanation: "A `try` block must be followed by either a `catch` block, a `finally` block, or both. The combination `try-catch` is valid, and so is `try-finally` and `try-catch-finally`.",
        answers: [
            { text: "`try` alone.", correct: false, rationale: "Incorrect, must have catch/finally." },
            { text: "`catch` alone.", correct: false, rationale: "Incorrect, must follow try." },
            { text: "`try` followed only by `finally`.", correct: true, },
            { text: "`finally` followed by `catch`.", correct: false, rationale: "Incorrect, `catch` must precede `finally`." },
        ]
    },
    {
        question: "When is the stack trace created and printed?",
        explanation: "The stack trace is a record of the call hierarchy that led to the exception. It is created when the `Throwable` object is instantiated and is printed if the exception reaches the main thread without being caught.",
        answers: [
            { text: "When an exception object is declared.", correct: false, rationale: "Incorrect." },
            { text: "When an exception object is instantiated (thrown) and only if it is unhandled.", correct: true, },
            { text: "Only after the `finally` block executes.", correct: false, rationale: "Incorrect, execution stops when thrown." },
            { text: "Only when the `catch` block explicitly calls `e.printStackTrace()`.", correct: false, rationale: "Incorrect, printed by JVM if unhandled." },
        ]
    },
    {
        question: "In Java 7+, what is the purpose of **multi-catch** (e.g., `catch (A | B e)`)?",
        explanation: "Multi-catch allows a single `catch` block to handle multiple, unrelated exception types. The variable `e` in the catch block is implicitly `final` and its type is the most specific common supertype of A and B.",
        answers: [
            { text: "To catch multiple exceptions in sequential order.", correct: false, rationale: "Incorrect." },
            { text: "To specify one common handling logic for multiple unrelated exception types.", correct: true, },
            { text: "To catch only checked exceptions and not unchecked ones.", correct: false, rationale: "Incorrect, can catch both." },
            { text: "To wrap the caught exceptions into a single parent exception.", correct: false, rationale: "Incorrect, this is exception chaining." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following nested `try-catch` blocks?",
        explanation: "1. Outer `try` executes. 2. Inner `try` executes, prints 'A'. 3. Inner `try` throws `NPE`. 4. Inner `catch` handles it, prints 'B'. 5. Execution continues in outer `try`, prints 'C'. 6. Outer `finally` executes, prints 'D'.",
        answers: [
            { text: "A B D", correct: false, rationale: "Incorrect, misses C." },
            { text: "A C D", correct: false, rationale: "Incorrect, misses B." },
            { text: "A B C D", correct: true, },
            { text: "A B", correct: false, rationale: "Incorrect, misses C and D." },
        ],
        codeSnippet: "try {\n    try {\n        System.out.println(\"A\");\n        String s = null; s.length(); // NPE thrown\n    } catch (NullPointerException e) {\n        System.out.println(\"B\");\n    }\n    System.out.println(\"C\");\n} finally {\n    System.out.println(\"D\");\n}"
    },
    {
        question: "Which of the following common exceptions is the result of attempting to use an object reference that has not been initialized (i.e., holds the value `null`)?",
        explanation: "`NullPointerException` is thrown when attempting to access a method or field on a reference variable that holds the value `null`.",
        answers: [
            { text: "`IllegalAccessException`", correct: false, rationale: "Incorrect, relates to access modifiers/reflection." },
            { text: "`NullPointerException`", correct: true, },
            { text: "`UninitializedException`", correct: false, rationale: "Incorrect class name." },
            { text: "`StackOverflowError`", correct: false, rationale: "Incorrect, relates to deep recursion." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the code snippet?",
        explanation: "1. `try` block executes, prints 'Start'. 2. `return 1;` executes. 3. The `finally` block executes *before* the return: prints 'Finally'. 4. The method returns the value 1. The line `System.out.println(\"End\");` is outside the method and is not executed.",
        answers: [
            { text: "Start Finally End", correct: false, rationale: "Incorrect, End is not printed." },
            { text: "Start Finally", correct: true, },
            { text: "Start", correct: false, rationale: "Incorrect, finally executes." },
            { text: "Finally Start", correct: false, rationale: "Incorrect, finally executes last." },
        ],
        codeSnippet: "public void test() {\n    try {\n        System.out.println(\"Start\");\n        return;\n    } finally {\n        System.out.println(\"Finally\");\n    }\n}\n// Call: test();"
    },
    {
        question: "If a `try` block executes successfully (no exception is thrown), how does program flow continue?",
        explanation: "If no exception occurs, the `try` block completes, the corresponding `catch` blocks are skipped, and execution proceeds directly to the `finally` block (if present), and then to the code following the entire `try-catch-finally` structure.",
        answers: [
            { text: "The `catch` block is executed first, then the `finally` block.", correct: false, rationale: "Incorrect, catch is skipped." },
            { text: "Execution immediately moves to the code following the entire block, skipping `finally`.", correct: false, rationale: "Incorrect, `finally` runs." },
            { text: "The `catch` blocks are skipped, and execution proceeds to the `finally` block (if present).", correct: true, },
            { text: "The `try` block is executed again.", correct: false, rationale: "Incorrect." },
        ]
    },

    // --- III. Method Invocation and Propagation (Q26-Q35) ---
    {
        question: "If `MethodA` calls `MethodB`, and `MethodB` throws an unchecked exception, what must `MethodA` do?",
        explanation: "Unchecked exceptions propagate automatically up the call stack. No special handling (`try-catch` or `throws` declaration) is required in `MethodA`, although it may choose to handle it.",
        answers: [
            { text: "Declare the exception in its signature using `throws`.", correct: false, rationale: "Incorrect, optional for unchecked." },
            { text: "Catch the exception using `try-catch`.", correct: false, rationale: "Incorrect, optional for unchecked." },
            { text: "Nothing is required; the exception propagates automatically.", correct: true, },
            { text: "Convert the exception to a checked exception and rethrow it.", correct: false, rationale: "Incorrect, this is a choice, not a requirement." },
        ]
    },
    {
        question: "If `MethodA` calls `MethodB`, and `MethodB` declares a checked exception, what must `MethodA` do to satisfy the compiler?",
        explanation: "For a checked exception, the calling method must either handle it locally (`try-catch`) or declare that it, too, throws the exception (`throws`).",
        answers: [
            { text: "Call `MethodB` within a `try-catch` block.", correct: false, rationale: "Incorrect, `throws` is also an option." },
            { text: "Declare the exception in its signature using `throws`.", correct: false, rationale: "Incorrect, `try-catch` is also an option." },
            { text: "Either handle the exception locally or declare it in its own signature.", correct: true, },
            { text: "Convert the exception to a `RuntimeException`.", correct: false, rationale: "Incorrect, this avoids the requirement but isn't the only way." },
        ]
    },
    {
        question: "Which of the following is true about checked exceptions in the context of method overriding?",
        explanation: "When overriding a method, the subclass method can declare **fewer** or **no** checked exceptions, or the **same** checked exceptions, but it **cannot** declare any new checked exceptions or checked exceptions that are broader than the parent's declared exceptions.",
        answers: [
            { text: "The overriding method must declare the exact same exceptions as the superclass method.", correct: false, rationale: "Incorrect, it can declare fewer/none." },
            { text: "The overriding method can declare any checked exception, even if the superclass method does not.", correct: false, rationale: "Incorrect, it cannot declare new checked exceptions." },
            { text: "The overriding method can declare a subtype of the exception declared by the superclass method.", correct: true, },
            { text: "The overriding method can declare any `RuntimeException` even if the superclass method does not.", correct: false, rationale: "Incorrect, RuntimeExceptions can be added, but the question asks about checked exceptions." },
        ]
    },
    {
        question: "If a class implements an interface method that does not declare any exceptions, what exceptions can the concrete implementation method legally throw?",
        explanation: "The implementation method must adhere to the interface's contract for checked exceptions (i.e., it cannot add new checked exceptions). However, since unchecked exceptions are not part of the contract, the method is always free to throw any `RuntimeException` or `Error`.",
        answers: [
            { text: "Any checked exception.", correct: false, rationale: "Incorrect, must adhere to interface contract." },
            { text: "Only unchecked exceptions (`RuntimeException` and its subclasses).", correct: true, },
            { text: "No exceptions at all.", correct: false, rationale: "Incorrect, unchecked are always allowed." },
            { text: "Only exceptions defined in the `java.lang` package.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "In the context of exception **chaining**, what is the primary purpose of the `initCause(Throwable cause)` method or the constructor parameter that accepts a `Throwable`?",
        explanation: "Exception chaining links a new, higher-level exception to the original, lower-level exception (the 'cause'). This preserves the history of the error, making debugging much easier.",
        answers: [
            { text: "To replace the original exception with a new one.", correct: false, rationale: "Incorrect, it links them." },
            { text: "To prevent the original exception from ever reaching the main method.", correct: false, rationale: "Incorrect." },
            { text: "To preserve the original exception by wrapping it in a new one, aiding debugging.", correct: true, },
            { text: "To automatically convert a checked exception into an unchecked exception.", correct: false, rationale: "Incorrect, that's wrapping, not necessarily chaining's primary purpose." },
        ]
    },

    // --- IV. Common Exception Recognition (Q36-Q45) ---
    {
        question: "Which exception is typically thrown when a method expects a number from a `String`, but the `String` contains non-numeric characters (e.g., `Integer.parseInt(\"abc\")`)?",
        explanation: "`NumberFormatException` is thrown when a string has an inappropriate format to be converted into a numeric type, and it is a subclass of `RuntimeException`.",
        answers: [
            { text: "`ArithmeticException`", correct: false, rationale: "Incorrect, thrown for invalid math operations." },
            { text: "`NumberFormatException`", correct: true, },
            { text: "`IllegalFormatStringException`", correct: false, rationale: "Incorrect class name." },
            { text: "`NullPointerException`", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "What exception is thrown when an illegal mathematical operation, such as integer division by zero, is attempted?",
        explanation: "`ArithmeticException` is thrown for arithmetic errors. Note: Floating-point division by zero results in `Infinity` or `-Infinity`, not an exception.",
        answers: [
            { text: "`DivisionByZeroException`", correct: false, rationale: "Incorrect class name." },
            { text: "`IllegalStateException`", correct: false, rationale: "Incorrect." },
            { text: "`ArithmeticException`", correct: true, },
            { text: "`InputMismatchException`", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Which exception is thrown when a program tries to read or write beyond the bounds of an array (e.g., `myArray[10]` where size is 5)?",
        explanation: "`ArrayIndexOutOfBoundsException` is the specific exception for array access outside its defined boundaries. It is a type of unchecked exception.",
        answers: [
            { text: "`IndexOutOfBoundsException`", correct: false, rationale: "Incorrect, this is the abstract superclass." },
            { text: "`ArrayIndexOutOfBoundsException`", correct: true, },
            { text: "`ArrayStoreException`", correct: false, rationale: "Incorrect, thrown when storing an incompatible type in an array." },
            { text: "`IllegalAccessError`", correct: false, rationale: "Incorrect, this is an Error." },
        ]
    },
    {
        question: "Which of the following is the most appropriate exception to throw when a method is called on an object that is in an inappropriate or uninitialized state (e.g., calling `next()` before `hasNext()` on an iterator)?",
        explanation: "`IllegalStateException` is the standard runtime exception to indicate that the object is not in the correct state for the requested operation.",
        answers: [
            { text: "`RuntimeException`", correct: false, rationale: "Incorrect, too general." },
            { text: "`IllegalStateException`", correct: true, },
            { text: "`UncheckedException`", correct: false, rationale: "Incorrect class name." },
            { text: "`NullPointerException`", correct: false, rationale: "Incorrect, used for null references." },
        ]
    },
    {
        question: "If a thread calls itself recursively without a terminating condition, leading to the exhaustion of thread memory, which `Throwable` is typically thrown?",
        explanation: "Excessive deep recursion consumes the stack memory allocated to the thread, leading to a `StackOverflowError`, which is an `Error` and generally unrecoverable.",
        answers: [
            { text: "`OutOfMemoryError`", correct: false, rationale: "Incorrect, this relates to heap memory." },
            { text: "`StackOverflowError`", correct: true, },
            { text: "`IllegalThreadStateException`", correct: false, rationale: "Incorrect." },
            { text: "`InfiniteLoopException`", correct: false, rationale: "Incorrect class name." },
        ]
    },

    // --- V. Advanced Throwing and Custom Exceptions (Q46-Q50) ---
    {
        question: "When creating a **custom checked exception**, which class should it typically extend?",
        explanation: "To create a checked exception, the custom class must extend the `Exception` class or a subclass of `Exception` (that is not `RuntimeException`).",
        answers: [
            { text: "`java.lang.Error`", correct: false, rationale: "Incorrect, creates an Error." },
            { text: "`java.lang.RuntimeException`", correct: false, rationale: "Incorrect, creates an unchecked exception." },
            { text: "`java.lang.Throwable`", correct: false, rationale: "Incorrect, too general; `Exception` is the standard." },
            { text: "`java.lang.Exception`", correct: true, },
        ]
    },
    {
        question: "When creating a **custom unchecked exception**, which class should it typically extend?",
        explanation: "To create an unchecked exception, the custom class must extend `RuntimeException` or one of its subclasses.",
        answers: [
            { text: "`java.lang.Exception`", correct: false, rationale: "Incorrect, creates a checked exception." },
            { text: "`java.lang.RuntimeException`", correct: true, },
            { text: "`java.lang.Error`", correct: false, rationale: "Incorrect, creates an Error." },
            { text: "`java.lang.Throwable`", correct: false, rationale: "Incorrect, too general." },
        ]
    },
    {
        question: "Debugging: Why does the following method result in a **compile-time error**?",
        explanation: "The `catch` block catches `IOException` (a checked exception) but does not rethrow it, handle it, or print it. The next line, `throw new IOException(\"Error\")`, is located *outside* the `try-catch` block. Since `IOException` is a checked exception, and the method does not declare it using `throws IOException`, the compiler flags it as an unhandled checked exception.",
        answers: [
            { text: "The `try` block must be followed by a `finally` block.", correct: false, rationale: "Incorrect, `finally` is optional." },
            { text: "The `catch` block is empty, which is invalid.", correct: false, rationale: "Incorrect, empty catch blocks are valid but poor practice." },
            { text: "The checked exception `IOException` is thrown outside the `try-catch` but not declared in the method signature.", correct: true, },
            { text: "The exception message must contain the cause.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "public void testMethod() {\n    try {\n        // ... some code\n    } catch (IOException e) {\n    }\n    throw new IOException(\"Error\"); // Error line\n}"
    },
    {
        question: "What is the correct syntax for invoking a method that is declared as `void process(int x) throws FileNotFoundException`?",
        explanation: "Since `FileNotFoundException` is a checked exception, the calling code must either use a `try-catch` block to handle it or declare the exception itself using `throws` (implicitly passing the responsibility up the chain).",
        answers: [
            { text: "`process(10);` (with no surrounding try-catch).", correct: false, rationale: "Incorrect, checked exception must be handled/declared." },
            { text: "`try { process(10); } catch (FileNotFoundException e) { /* handle */ }`", correct: true, },
            { text: "`process(10) throws FileNotFoundException;`", correct: false, rationale: "Incorrect, `throws` is for declaration, not invocation." },
            { text: "`process(10) catches FileNotFoundException;`", correct: false, rationale: "Incorrect syntax." },
        ]
    },
    {
        question: "What is the primary benefit of the **fail-fast** mechanism (often involving exceptions) in Java collections (like `ArrayList` iterators)?",
        explanation: "Fail-fast iterators immediately throw a `ConcurrentModificationException` (an unchecked exception) if the underlying collection is structurally modified while the iteration is in progress. This prevents indeterminate behavior and corruption, making bugs visible earlier.",
        answers: [
            { text: "It prevents memory leaks by immediately terminating the thread.", correct: false, rationale: "Incorrect." },
            { text: "It ensures the collection can only be modified by a single thread.", correct: false, rationale: "Incorrect, not its primary goal." },
            { text: "It immediately detects and throws an exception upon structural modification during iteration, preventing indeterminate state.", correct: true, },
            { text: "It converts all checked exceptions into unchecked exceptions for convenience.", correct: false, rationale: "Incorrect." },
        ]
    },

    // --- I. String and StringBuilder Manipulation (Q1-Q15) ---
    {
        question: "Output Prediction: What is the resulting value of `s3`?",
        explanation: "String concatenation (`+`) creates a **new** String object at each step because String objects are immutable. `s1` ('A') + `s2` ('B') creates a new String 'AB'. Then 'AB' + 'C' creates the final String 'ABC'.",
        answers: [
            { text: "Reference to the original 'A' object.", correct: false, rationale: "Incorrect, String is immutable." },
            { text: "A new String object with the value 'ABC'.", correct: true, },
            { text: "Compilation Error.", correct: false, rationale: "Incorrect." },
            { text: "The system uses the String Pool for concatenation.", correct: false, rationale: "Incorrect, concatenation with '+' creates new objects outside the pool." },
        ],
        codeSnippet: "String s1 = \"A\";\nString s2 = \"B\";\nString s3 = s1 + s2 + \"C\";"
    },
    {
        question: "Debugging: Which of the following `String` methods is incorrectly described as modifying the original string object?",
        explanation: "All methods of the `String` class (like `replace`, `substring`, `trim`, `toLowerCase`) return a new String object containing the result. They **never** modify the original String because String objects are immutable.",
        answers: [
            { text: "`s.toUpperCase()` returns a new string in uppercase.", correct: false, rationale: "Correct description." },
            { text: "`s.substring(1)` returns a new string starting from index 1.", correct: false, rationale: "Correct description." },
            { text: "`s.replace('a', 'b')` modifies the original string.", correct: true, rationale: "Incorrect description. It returns a new String object." },
            { text: "`s.trim()` returns a new string with leading/trailing whitespace removed.", correct: false, rationale: "Correct description." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the following comparison logic?",
        explanation: "1. `s1 == s2` is `true` because both are string literals in the String Pool. 2. `s3` is created using the `new` keyword, which forces creation outside the String Pool. 3. `s1 == s3` is `false` because they are two different objects in memory (different references), even though their contents are the same. 4. `s1.equals(s3)` is `true` because `equals` compares the content, not the reference.",
        answers: [
            { text: "true, true, true", correct: false, rationale: "Incorrect, `s1 == s3` is false." },
            { text: "true, false, true", correct: true, },
            { text: "false, false, true", correct: false, rationale: "Incorrect, `s1 == s2` is true due to the pool." },
            { text: "true, false, false", correct: false, rationale: "Incorrect, `equals` is true." },
        ],
        codeSnippet: "String s1 = \"test\"; String s2 = \"test\"; String s3 = new String(\"test\");\n// Output: (s1 == s2) + \", \" + (s1 == s3) + \", \" + s1.equals(s3);"
    },
    {
        question: "Which `StringBuilder` method is used to insert content at a specific index, pushing subsequent characters back?",
        explanation: "The `insert(int offset, String str)` method modifies the `StringBuilder` in place by inserting the specified string at the given offset, demonstrating the mutability of the `StringBuilder` class.",
        answers: [
            { text: "`append(String str)`", correct: false, rationale: "Incorrect, appends only to the end." },
            { text: "`replace(int start, int end, String str)`", correct: false, rationale: "Incorrect, replaces a segment." },
            { text: "`insert(int offset, String str)`", correct: true, },
            { text: "`setCharAt(int index, char ch)`", correct: false, rationale: "Incorrect, replaces only one character." },
        ]
    },
    {
        question: "Output Prediction: What is the final content of the `StringBuilder` object?",
        explanation: "1. `sb` starts as 'A'. 2. `sb.append(\"B\")` makes it 'AB'. 3. `sb.insert(1, \"C\")` inserts 'C' at index 1: 'ACB'. 4. `sb.delete(2, 3)` deletes the character at index 2 (which is 'B', range is exclusive of end index): 'AC'.",
        answers: [
            { text: "ACB", correct: false, rationale: "Incorrect, the delete operation runs last." },
            { text: "AB", correct: false, rationale: "Incorrect." },
            { text: "AC", correct: true, },
            { text: "Compilation Error.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "StringBuilder sb = new StringBuilder(\"A\");\nsb.append(\"B\");\nsb.insert(1, \"C\");\nsb.delete(2, 3);"
    },
    {
        question: "What happens when a `StringBuilder` instance is passed to a method and modified inside that method?",
        explanation: "`StringBuilder` is mutable. When the reference (passed by value) points to the single object, modifying the object's content inside the method affects the same object in the caller's scope.",
        answers: [
            { text: "A copy of the `StringBuilder` object is created, and the original remains unchanged.", correct: false, rationale: "Incorrect, only the reference is copied." },
            { text: "The original `StringBuilder` object is modified in the caller's scope.", correct: true, },
            { text: "A `NullPointerException` occurs due to reference reassignment.", correct: false, rationale: "Incorrect, reassignment is not happening here." },
            { text: "The `StringBuilder` is converted back to an immutable `String`.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Which of the following methods, when applied to a `String`, results in a **runtime exception** if the input string is `null`?",
        explanation: "Attempting to call any instance method (e.g., `length()`, `toUpperCase()`, `substring()`) on a `null` reference results in a `NullPointerException` at runtime.",
        answers: [
            { text: "`s.length()`", correct: true, },
            { text: "`String.valueOf(s)`", correct: false, rationale: "Incorrect, `String.valueOf(null)` returns the string 'null'." },
            { text: "`s.isEmpty()`", correct: true, },
            { text: "`s.replace(\"a\", \"b\")`", correct: true, },
        ],
        correctAnswerRationale: "All instance methods called on a null object will throw a NullPointerException. A question like this typically looks for the most direct usage that causes the issue. Options A, C, and D are all correct in causing a NullPointerException. The best single answer is often the simplest method call, like `length()` or `isEmpty()`. Choosing `s.length()` as the primary example.",
    },
    {
        question: "Output Prediction: What is the output of the `lastIndexOf()` call?",
        explanation: "`lastIndexOf(String str, int fromIndex)` searches backward starting from `fromIndex`. The string is 'A B C D B'. Searching backward from index 3 (the 'D' in 'D B') finds the second 'B' at index 4, which is after the starting point of 3. The search finds the second 'B' at index 4.",
        answers: [
            { text: "4", correct: false, rationale: "Incorrect, searching backward from 3 finds 'D' at 3, 'C' at 2, 'B' at 4." },
            { text: "4", correct: true, rationale: "Searching backward from index 3 (the 'D') finds the first occurrence *before or at* index 3, which is the 'B' at index 4." },
            { text: "1", correct: false, rationale: "Incorrect, 1 is the first index." },
            { text: "0", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "String s = \"A B C D B\"; \n// Index positions: 0 1 2 3 4 5 6 7 8\nSystem.out.println(s.lastIndexOf(\"B\", 3));"
    },
    {
        question: "What is the key difference between `StringBuilder` and `StringBuffer`?",
        explanation: "`StringBuffer` methods are synchronized, making it thread-safe for concurrent access, but resulting in slower performance than the non-synchronized, non-thread-safe `StringBuilder`.",
        answers: [
            { text: "`StringBuffer` is immutable, while `StringBuilder` is mutable.", correct: false, rationale: "Incorrect, both are mutable." },
            { text: "`StringBuilder` is thread-safe (synchronized), while `StringBuffer` is not.", correct: false, rationale: "Incorrect, the opposite is true." },
            { text: "`StringBuffer` is thread-safe (synchronized), while `StringBuilder` is not, making `StringBuilder` generally faster.", correct: true, },
            { text: "`StringBuilder` is used for arrays, `StringBuffer` is used for lists.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Which two methods must be chained together to convert a `StringBuilder` object back into a heap-allocated `String` object?",
        explanation: "The `toString()` method of `StringBuilder` is used to create a new, immutable `String` object with the contents of the buffer.",
        answers: [
            { text: "`toString().trim()`", correct: false, rationale: "Incorrect." },
            { text: "`append().getStr()`", correct: false, rationale: "Incorrect methods." },
            { text: "`toString()`", correct: true, },
            { text: "`valueOf().toStr()`", correct: false, rationale: "Incorrect methods." },
        ]
    },
    {
        question: "Output Prediction: What is the value of `s.charAt(3)`?",
        explanation: "String indices are 0-based. The string is 'Hello'. Index 0 is 'H', 1 is 'e', 2 is 'l', 3 is 'l', 4 is 'o'.",
        answers: [
            { text: "'l'", correct: true, },
            { text: "'o'", correct: false, rationale: "Incorrect, 'o' is at index 4." },
            { text: "'L'", correct: false, rationale: "Incorrect, case sensitivity." },
            { text: "A runtime exception (IndexOutOfBoundsException).", correct: false, rationale: "Incorrect, index 3 is valid." },
        ],
        codeSnippet: "String s = \"Hello\";\n// System.out.println(s.charAt(3));"
    },
    {
        question: "Which of the following accurately describes how the `String` class handles the memory of its object references?",
        explanation: "String literals are stored in the String Constant Pool (SCP). When a literal is encountered, the JVM first checks the SCP. If the literal exists, the existing reference is reused; otherwise, a new string is created and placed in the SCP.",
        answers: [
            { text: "All `String` objects are created on the Heap and are eligible for garbage collection.", correct: false, rationale: "Incorrect, literals go to the String Pool." },
            { text: "String literals are stored in the String Constant Pool (SCP) for reuse, optimizing memory.", correct: true, },
            { text: "The `StringBuilder` class uses the String Pool to manage its internal buffer efficiently.", correct: false, rationale: "Incorrect, StringBuilder uses the Heap." },
            { text: "String objects can be explicitly freed using `finalize()`.", correct: false, rationale: "Incorrect, memory management is automatic." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the `indexOf()` method call?",
        explanation: "`indexOf(\"a\", 3)` starts the search for the character 'a' at index 3 (the 'b' in 'banana'). Index 3 is 'a', 4 is 'n', 5 is 'a'. The search starts at index 3, and the character at index 3 is 'a', so it is found immediately.",
        answers: [
            { text: "1", correct: false, rationale: "Incorrect, 1 is the first 'a'." },
            { text: "3", correct: true, },
            { text: "5", correct: false, rationale: "Incorrect." },
            { text: "-1", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "String s = \"banana\";\n// Index positions: 0 1 2 3 4 5\n// Output: s.indexOf('a', 3);"
    },
    {
        question: "When should `StringBuilder` be used instead of the `+` operator for string concatenation?",
        explanation: "In a loop, the `+` operator forces the creation of a new `String` object in every iteration, leading to poor performance and excessive memory churn. `StringBuilder` modifies its buffer in place, making it far more efficient.",
        answers: [
            { text: "When string length is unknown.", correct: false, rationale: "Incorrect reason." },
            { text: "When performing string manipulations inside a loop or a performance-critical section.", correct: true, },
            { text: "Only when dealing with multi-threaded environments.", correct: false, rationale: "Incorrect, `StringBuffer` is preferred for multi-threading." },
            { text: "When the concatenated string will be exactly 256 characters long.", correct: false, rationale: "Incorrect reason." },
        ]
    },
    {
        question: "Which of the following methods returns a new `String` object containing a subset of characters from the original string?",
        explanation: "The `substring()` method is designed to extract a portion of the original string, returning it as a new, distinct `String` object.",
        answers: [
            { text: "`s.charAt(index)`", correct: false, rationale: "Incorrect, returns a single character." },
            { text: "`s.concat(str)`", correct: false, rationale: "Incorrect, appends one string to another." },
            { text: "`s.substring(start, end)`", correct: true, },
            { text: "`s.indexOf(str)`", correct: false, rationale: "Incorrect, returns an index." },
        ]
    },

    // --- II. java.time API (Q16-Q30) ---
    {
        question: "Which method is the correct way to calculate the difference between two `LocalDate` objects in terms of years, months, and days?",
        explanation: "The `java.time.Period` class is specifically designed to represent a quantity or span of time in date-based units (years, months, days) between two `LocalDate` objects.",
        answers: [
            { text: "`Duration.between(date1, date2)`", correct: false, rationale: "Incorrect, `Duration` measures time in seconds/nanoseconds." },
            { text: "`Period.between(date1, date2)`", correct: true, },
            { text: "`date1.minus(date2)`", correct: false, rationale: "Incorrect, subtraction is not available." },
            { text: "`ChronoUnit.DAYS.between(date1, date2)`", correct: false, rationale: "Incorrect, this calculates only one unit (days)." },
        ]
    },
    {
        question: "Output Prediction: What is the result of the `plusDays()` method call?",
        explanation: "The `LocalDate` objects are immutable. `date1.plusDays(10)` creates a new `LocalDate` object for '2024-03-25'. `date1` itself remains '2024-03-15'.",
        answers: [
            { text: "date1 is 2024-03-25", correct: false, rationale: "Incorrect, date1 is immutable." },
            { text: "date2 is 2024-03-25", correct: true, },
            { text: "Compilation Error.", correct: false, rationale: "Incorrect." },
            { text: "A runtime exception.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "LocalDate date1 = LocalDate.of(2024, 3, 15);\nLocalDate date2 = date1.plusDays(10);\n// Output: date2"
    },
    {
        question: "Which `java.time` class is best suited for measuring a difference in time, such as 3 hours, 30 minutes, and 15 seconds?",
        explanation: "`Duration` is used to measure time in time-based units (seconds and nanoseconds) between two `LocalTime` or `LocalDateTime` objects. `Period` is for date-based units.",
        answers: [
            { text: "`java.time.Period`", correct: false, rationale: "Incorrect, for date units (Years, Months, Days)." },
            { text: "`java.time.Duration`", correct: true, },
            { text: "`java.time.Temporal`", correct: false, rationale: "Incorrect, this is the interface." },
            { text: "`java.time.LocalTime`", correct: false, rationale: "Incorrect, this represents a point in time." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the format operation?",
        explanation: "The pattern `yyyy/MM/dd` specifies the format: four-digit year (2025), two-digit month (01), and two-digit day (10).",
        answers: [
            { text: "2025/1/10", correct: false, rationale: "Incorrect, MM forces two digits." },
            { text: "2025/01/10", correct: true, },
            { text: "10/01/2025", correct: false, rationale: "Incorrect." },
            { text: "10/1/25", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "LocalDate date = LocalDate.of(2025, 1, 10);\nDateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"yyyy/MM/dd\");\n// Output: date.format(formatter);"
    },
    {
        question: "Which statement is true regarding the mutability of the `java.time` classes (`LocalDate`, `LocalTime`, `LocalDateTime`)?",
        explanation: "All primary classes in the `java.time` package are immutable. Any method that appears to change a value (like `plusDays()`) actually returns a brand-new object with the modified value.",
        answers: [
            { text: "They are mutable, allowing direct modification of the date/time instance.", correct: false, rationale: "Incorrect." },
            { text: "They are immutable, and methods like `plusDays()` return a new instance.", correct: true, },
            { text: "`LocalDate` is immutable, but `LocalTime` is mutable.", correct: false, rationale: "Incorrect, all are immutable." },
            { text: "Their mutability depends on the time zone setting.", correct: false, rationale: "Incorrect, time zones are handled by `ZonedDateTime`." },
        ]
    },
    {
        question: "Which method of `LocalDateTime` is used to change the date to the first day of the next month?",
        explanation: "`withDayOfMonth(1)` changes the day of the current month to 1. `plusMonths(1)` moves to the next month.",
        answers: [
            { text: "`toNextMonth().withDayOfMonth(1)`", correct: false, rationale: "Incorrect methods." },
            { text: "`plusMonths(1).withDayOfMonth(1)`", correct: true, },
            { text: "`withDayOfMonth(1).plusMonths(1)`", correct: false, rationale: "Incorrect, this could jump *two* months if the starting day is the last day of the month." },
            { text: "`minusDays(30).plusMonths(1)`", correct: false, rationale: "Incorrect, this is error-prone." },
        ]
    },
    {
        question: "Output Prediction: What is the result of adding the period to the date?",
        explanation: "The date is 2024-01-31. The period is 1 month. Adding 1 month to January 31st results in the last day of February, which is 2024-02-29 (since 2024 is a leap year). The `plus()` method correctly handles end-of-month adjustments.",
        answers: [
            { text: "2024-03-01", correct: false, rationale: "Incorrect." },
            { text: "2024-02-29", correct: true, },
            { text: "2024-02-28", correct: false, rationale: "Incorrect, 2024 is a leap year." },
            { text: "Compilation Error.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "LocalDate date = LocalDate.of(2024, 1, 31);\nPeriod period = Period.ofMonths(1);\n// Output: date.plus(period);"
    },
    {
        question: "Which pattern symbol is used in `DateTimeFormatter` to represent the time of day in the 1 to 12 format (AM/PM)?",
        explanation: "The pattern symbol `h` is used for the hour in the 1-12 range (AM/PM). `H` is for 0-23 (24-hour clock).",
        answers: [
            { text: "k", correct: false, rationale: "Incorrect, hour 1-24." },
            { text: "H", correct: false, rationale: "Incorrect, hour 0-23." },
            { text: "h", correct: true, },
            { text: "K", correct: false, rationale: "Incorrect, hour 0-11 (AM/PM)." },
        ]
    },
    {
        question: "Given a `LocalDateTime` object, how do you correctly retrieve its components as separate `LocalDate` and `LocalTime` objects?",
        explanation: "The `toLocalDate()` and `toLocalTime()` methods are available on `LocalDateTime` to extract the date and time parts respectively.",
        answers: [
            { text: "`dateTime.getDate()` and `dateTime.getTime()`", correct: false, rationale: "Incorrect, legacy API methods." },
            { text: "`dateTime.toDate()` and `dateTime.toTime()`", correct: false, rationale: "Incorrect methods." },
            { text: "`dateTime.toLocalDate()` and `dateTime.toLocalTime()`", correct: true, },
            { text: "Explicit casting is required: `(LocalDate) dateTime`.", correct: false, rationale: "Incorrect, casting is not applicable." },
        ]
    },
    {
        question: "What is the result of using `DateTimeFormatter.ISO_LOCAL_DATE` to format `LocalDate.of(2025, 12, 5)`?",
        explanation: "The `ISO_LOCAL_DATE` formatter produces a string in the standard ISO-8601 format: `YYYY-MM-DD`.",
        answers: [
            { text: "2025-12-05", correct: true, },
            { text: "12-05-2025", correct: false, rationale: "Incorrect." },
            { text: "5 Dec 2025", correct: false, rationale: "Incorrect." },
            { text: "12/5/2025", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the date comparison?",
        explanation: "`isEqual()` compares two `LocalDate` objects. Both dates represent the same point in time (January 1st, 2025). Therefore, the method returns `true`.",
        answers: [
            { text: "false", correct: false, rationale: "Incorrect." },
            { text: "true", correct: true, },
            { text: "A runtime exception.", correct: false, rationale: "Incorrect." },
            { text: "The result depends on the current time zone.", correct: false, rationale: "Incorrect, `LocalDate` is time zone agnostic." },
        ],
        codeSnippet: "LocalDate dateA = LocalDate.of(2025, 1, 1);\nLocalDate dateB = LocalDate.of(2025, 1, 1);\n// Output: dateA.isEqual(dateB);"
    },
    {
        question: "Which type of exception is thrown if you attempt to create a `LocalDate` for February 30th?",
        explanation: "The date/time classes perform validation. Attempting to create an invalid date (like day 30 in month 2/Feb) throws a `DateTimeException` (a type of `RuntimeException`).",
        answers: [
            { text: "`IllegalArgumentException`", correct: false, rationale: "Incorrect, specific to `java.time`." },
            { text: "`DateTimeException`", correct: true, },
            { text: "`ValidationException`", correct: false, rationale: "Incorrect class name." },
            { text: "`NullPointerException`", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Output Prediction: What is the result of parsing the date string?",
        explanation: "The pattern `dd-MM-yyyy` is matched to the string '15-06-2024'. The parser successfully creates the `LocalDate` object.",
        answers: [
            { text: "2024-06-15", correct: true, },
            { text: "2024-15-06", correct: false, rationale: "Incorrect, the pattern defines the order." },
            { text: "A `DateTimeParseException` is thrown.", correct: false, rationale: "Incorrect, the format is correct." },
            { text: "2024-05-15", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "String dateStr = \"15-06-2024\";\nDateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"dd-MM-yyyy\");\nLocalDate date = LocalDate.parse(dateStr, formatter);\n// Output: date"
    },
    {
        question: "Which unit from `java.time.temporal.ChronoUnit` is typically used to represent time difference in minutes and seconds, commonly with `Duration`?",
        explanation: "`ChronoUnit` provides a standard set of date and time units. `SECONDS` and `NANOS` are fundamental for `Duration`. `MINUTES` is often used for human-readable time calculations.",
        answers: [
            { text: "`WEEKS`", correct: false, rationale: "Incorrect, date-based." },
            { text: "`MINUTES`", correct: true, },
            { text: "`YEARS`", correct: false, rationale: "Incorrect, date-based." },
            { text: "`DECADES`", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "What is the key difference between `LocalDate.now()` and `LocalDateTime.now()`?",
        explanation: "`LocalDate.now()` returns the current date without the time component. `LocalDateTime.now()` returns both the current date and the current time component (to the nanosecond precision).",
        answers: [
            { text: "`LocalDate` is time zone-aware; `LocalDateTime` is not.", correct: false, rationale: "Incorrect, both are time zone-agnostic." },
            { text: "`LocalDate` omits the time component; `LocalDateTime` includes both date and time.", correct: true, },
            { text: "They return the same object type but with different formatting.", correct: false, rationale: "Incorrect, they return different types." },
            { text: "`LocalDate` returns the date from the String Pool.", correct: false, rationale: "Incorrect concept." },
        ]
    },

    // --- III. ArrayList Manipulation and Generics (Q31-Q40) ---
    {
        question: "Debugging: Which of the following attempts to remove an element from an `ArrayList<Integer>` will result in an unexpected logical behavior?",
        explanation: "The `remove()` method is overloaded: `remove(int index)` and `remove(Object o)`. Passing the literal `5` defaults to the primitive `int`, which calls `remove(int index)`. If the goal was to remove the *value* 5, the wrong method is called, leading to a logical error if the list does not have an element at index 5.",
        answers: [
            { text: "`list.remove(Integer.valueOf(5));`", correct: false, rationale: "Correctly removes the *value* 5." },
            { text: "`list.remove(list.get(2));`", correct: false, rationale: "Correctly removes the element at index 2." },
            { text: "`list.remove(5);`", correct: true, rationale: "Interpreted as `remove(int index)`, removing the element at index 5, not the value 5." },
            { text: "`list.remove(new Integer(5));`", correct: false, rationale: "Correctly removes the *value* 5." },
        ]
    },
    {
        question: "What is the advantage of using **Generics** when declaring an `ArrayList` (e.g., `ArrayList<String>`)?",
        explanation: "Generics enforce type checking at compile time, eliminating the need for explicit type casting and preventing `ClassCastException` at runtime when retrieving elements.",
        answers: [
            { text: "It allows the list to store primitive data types directly.", correct: false, rationale: "Incorrect, still requires wrapper classes (Auto-boxing)." },
            { text: "It prevents array overflow at runtime.", correct: false, rationale: "Incorrect, related to list capacity." },
            { text: "It enforces compile-time type safety and eliminates the need for explicit casting on retrieval.", correct: true, },
            { text: "It guarantees the list is synchronized for multi-threaded access.", correct: false, rationale: "Incorrect, `ArrayList` is not synchronized." },
        ]
    },
    {
        question: "Output Prediction: What is the result of the `list.size()` after the following operations?",
        explanation: "1. List starts with ['A', 'B', 'C']. Size 3. 2. `list.remove(1)` removes the element at index 1 ('B'). List is now ['A', 'C']. Size 2. 3. `list.remove(\"C\")` removes the first occurrence of the object 'C'. List is now ['A']. Size 1.",
        answers: [
            { text: "3", correct: false, rationale: "Incorrect." },
            { text: "2", correct: false, rationale: "Incorrect." },
            { text: "1", correct: true, },
            { text: "0", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "ArrayList<String> list = new ArrayList<>();\nlist.add(\"A\"); list.add(\"B\"); list.add(\"C\");\nlist.remove(1);\nlist.remove(\"C\");\n// Output: list.size();"
    },
    {
        question: "What is the result of iterating over an `ArrayList` using a standard `for` loop and removing an element while iterating (e.g., `list.remove(i)` inside the loop)?",
        explanation: "Modifying the list (adding or removing) while using a standard indexed `for` loop or a traditional `for-each` loop causes the internal iterator to be corrupted, leading to a `ConcurrentModificationException` when the iterator check detects the change (fail-fast behavior), or potentially skipping elements.",
        answers: [
            { text: "It works correctly if `i--` is used after removal.", correct: false, rationale: "Incorrect, not guaranteed and poor practice." },
            { text: "A `ConcurrentModificationException` is typically thrown (fail-fast behavior).", correct: true, },
            { text: "The list is modified successfully without error.", correct: false, rationale: "Incorrect." },
            { text: "The removed element is placed in the String Pool.", correct: false, rationale: "Incorrect concept." },
        ]
    },
    {
        question: "Which of the following is the most thread-safe alternative to `ArrayList`?",
        explanation: "`CopyOnWriteArrayList` is a thread-safe implementation where all mutative operations (add, set, remove) are implemented by making a fresh copy of the underlying array. This ensures that concurrent reads do not require synchronization.",
        answers: [
            { text: "`LinkedList`", correct: false, rationale: "Incorrect, not thread-safe." },
            { text: "`Vector`", correct: false, rationale: "Incorrect, thread-safe but obsolete/slow due to internal synchronization." },
            { text: "`CopyOnWriteArrayList`", correct: true, },
            { text: "`Collections.synchronizedList(list)`", correct: false, rationale: "Incorrect, this wrapper is thread-safe but `CopyOnWriteArrayList` is generally a better tool for thread safety." },
        ]
    },
    {
        question: "If an `ArrayList<E>` is initialized with a capacity of 10, and 15 elements are added, what happens to the underlying array?",
        explanation: "`ArrayList` automatically resizes its internal array when the current capacity is exceeded. It typically increases the size by about 50% (e.g., from 10 to 15, or from 15 to 22, depending on the implementation). This involves creating a new, larger array and copying all elements.",
        answers: [
            { text: "A `CapacityOverflowException` is thrown.", correct: false, rationale: "Incorrect, list grows automatically." },
            { text: "The list capacity remains 10, and the new elements overwrite the first 5 elements.", correct: false, rationale: "Incorrect." },
            { text: "A new, larger internal array is created, and all 10 existing elements are copied to it.", correct: true, },
            { text: "The list is automatically converted to a `LinkedList`.", correct: false, rationale: "Incorrect." },
        ]
    },
    {
        question: "Which method is used to replace the element at a specific index in an `ArrayList` and returns the element that was replaced?",
        explanation: "The `set(int index, E element)` method replaces the element at the specified position and returns the element that was previously at that position.",
        answers: [
            { text: "`add(int index, E element)`", correct: false, rationale: "Incorrect, this inserts and shifts elements." },
            { text: "`replace(int index, E element)`", correct: false, rationale: "Incorrect method name." },
            { text: "`set(int index, E element)`", correct: true, },
            { text: "`update(int index, E element)`", correct: false, rationale: "Incorrect method name." },
        ]
    },
    {
        question: "Output Prediction: What is the output of the code snippet?",
        explanation: "The `indexOf(Object o)` method returns the index of the first occurrence of the specified element, which is 1 ('B').",
        answers: [
            { text: "0", correct: false, rationale: "Incorrect." },
            { text: "1", correct: true, },
            { text: "-1", correct: false, rationale: "Incorrect." },
            { text: "2", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "ArrayList<String> list = new ArrayList<>();\nlist.add(\"A\"); list.add(\"B\"); list.add(\"C\");\n// Output: list.indexOf(\"B\");"
    },
    {
        question: "Which of the following is the most efficient operation in a standard `ArrayList`?",
        explanation: "Accessing an element by index (`get(i)`) is an O(1) operation because `ArrayList` uses an array, allowing direct, random access to any element in constant time.",
        answers: [
            { text: "Adding an element at index 0.", correct: false, rationale: "O(n), requires shifting all subsequent elements." },
            { text: "Removing an element from the middle.", correct: false, rationale: "O(n), requires shifting elements." },
            { text: "Retrieving an element by index (`get(i)`).", correct: true, },
            { text: "Checking if an element exists (`contains(o)`).", correct: false, rationale: "O(n), requires iteration." },
        ]
    },
    {
        question: "If an `ArrayList` is declared as `ArrayList list;`, what type of warning/error will the compiler generate?",
        explanation: "Using a generic collection without specifying the type parameter (raw type) generates a **compiler warning** about unchecked operations, as it compromises type safety.",
        answers: [
            { text: "A compile-time error due to missing generics.", correct: false, rationale: "Incorrect, it's a warning." },
            { text: "An unchecked operation warning.", correct: true, },
            { text: "A runtime exception (ClassCastException).", correct: false, rationale: "Incorrect, it's a compile warning." },
            { text: "No warning or error, as `Object` is the default type.", correct: false, rationale: "Incorrect, warnings are still generated for raw types." },
        ]
    },

    // --- IV. Lambda Expressions and Predicates (Q41-Q50) ---
    {
        question: "Which statement best describes the purpose of the `java.util.function.Predicate` functional interface?",
        explanation: "A `Predicate<T>` represents a boolean-valued function that takes one argument of type `T`. Its single abstract method is `test(T t)`, which returns a boolean.",
        answers: [
            { text: "To perform an operation on an object and return a result of a different type.", correct: false, rationale: "Incorrect, this is `Function`." },
            { text: "To accept a single argument and return a boolean result based on a condition.", correct: true, },
            { text: "To supply a result without taking any input arguments.", correct: false, rationale: "Incorrect, this is `Supplier`." },
            { text: "To accept two arguments and produce a single result.", correct: false, rationale: "Incorrect, this is `BiFunction`." },
        ]
    },
    {
        question: "Which of the following lambda expressions correctly implements a `Predicate<String>` that checks if a string's length is greater than 5?",
        explanation: "The `Predicate<String>` interface expects one `String` argument and returns a boolean. The correct syntax omits the type declaration for the argument (inferred as `String`) and uses the arrow `->` to separate the parameter from the body.",
        answers: [
            { text: "`(String s) -> { if (s.length() > 5) return true; }`", correct: false, rationale: "Incorrect, curly braces require an explicit return for `false` path or a single expression without braces." },
            { text: "`(s) -> s.length() > 5`", correct: true, },
            { text: "`s.length() > 5;`", correct: false, rationale: "Incorrect syntax, parameter list is missing." },
            { text: "`s -> return s.length() > 5`", correct: false, rationale: "Incorrect, `return` keyword is used with curly braces." },
        ]
    },
    {
        question: "Output Prediction: What is the result of applying the lambda predicate?",
        explanation: "The lambda expression checks if the integer is divisible by 2. When applied to `10`, `10 % 2 == 0` is `true`.",
        answers: [
            { text: "10", correct: false, rationale: "Incorrect." },
            { text: "false", correct: false, rationale: "Incorrect." },
            { text: "true", correct: true, },
            { text: "Compilation Error.", correct: false, rationale: "Incorrect." },
        ],
        codeSnippet: "Predicate<Integer> isEven = x -> x % 2 == 0;\n// Output: isEven.test(10);"
    },
    {
        question: "Given a method signature `public static void filterList(List<String> list, Predicate<String> p)`, which method body uses the lambda predicate correctly to consume it?",
        explanation: "To consume the `Predicate`, the `test()` method must be called within the loop condition. The `removeIf` method (Java 8+) provides a streamlined way to consume a `Predicate` to remove elements matching the condition.",
        answers: [
            { text: "`list.stream().filter(p);`", correct: false, rationale: "Incorrect, this only creates a filtered stream, doesn't modify the list." },
            { text: "`for (String s : list) { if (p.run(s)) { ... } }`", correct: false, rationale: "Incorrect, method name is `test()`." },
            { text: "`list.removeIf(p);`", correct: true, },
            { text: "`list.apply(p);`", correct: false, rationale: "Incorrect method name." },
        ]
    },
    {
        question: "What method from the `Predicate` interface is used to combine two predicates with a logical 'OR' operation?",
        explanation: "The `or()` method is a default method in the `Predicate` interface. It returns a new predicate that is the short-circuiting logical OR of the two predicates.",
        answers: [
            { text: "`and()`", correct: false, rationale: "Incorrect, logical AND." },
            { text: "`or()`", correct: true, },
            { text: "`not()`", correct: false, rationale: "Incorrect, logical NOT (negation)." },
            { text: "`xor()`", correct: false, rationale: "Incorrect, not part of `Predicate`." },
        ]
    },
    {
        question: "Debugging: Why does the following lambda expression result in a **compile-time error**?",
        explanation: "Variables declared outside the lambda body but used inside it are considered **effectively final** (they cannot be reassigned). The line `x = 20;` inside the lambda violates this rule, as `x` is captured from the surrounding scope.",
        answers: [
            { text: "The lambda parameter `y` must have an explicit type declaration.", correct: false, rationale: "Incorrect, type can be inferred." },
            { text: "Variables captured from the outside scope must be immutable (effectively final).", correct: true, },
            { text: "The lambda body cannot contain more than one statement.", correct: false, rationale: "Incorrect, can contain multiple statements with curly braces." },
            { text: "The `Predicate` interface only accepts one parameter.", correct: false, rationale: "Incorrect, the parameter is correct." },
        ],
        codeSnippet: "int x = 10;\nPredicate<Integer> p = y -> {\n    x = 20; // Error line\n    return y > x;\n};"
    },
    {
        question: "Which of the following lambda expressions uses the **most concise** syntax for a `Predicate<Boolean>` that returns the inverse of the input boolean?",
        explanation: "For a single-parameter expression where the body is a single return statement, the parentheses around the parameter and the curly braces/return keyword can be omitted for conciseness.",
        answers: [
            { text: "`(b) -> { return !b; }`", correct: false, rationale: "Incorrect, not the most concise." },
            { text: "`b -> !b`", correct: true, },
            { text: "`!b`", correct: false, rationale: "Incorrect, parameter list is missing." },
            { text: "`Boolean b -> !b`", correct: false, rationale: "Incorrect, type cannot precede the parameter in this concise form." },
        ]
    },
    {
        question: "When applying a `Predicate` to a stream of objects, which stream method is typically used to filter the elements based on the predicate's condition?",
        explanation: "The `filter()` method accepts a `Predicate` as an argument and returns a new stream containing only the elements for which the predicate's `test()` method returns `true`.",
        answers: [
            { text: "`map(p)`", correct: false, rationale: "Incorrect, used for transformation." },
            { text: "`reduce(p)`", correct: false, rationale: "Incorrect, used for aggregation." },
            { text: "`filter(p)`", correct: true, },
            { text: "`forEach(p)`", correct: false, rationale: "Incorrect, used for terminal consumption." },
        ]
    },
    {
        question: "Given `Predicate<String> notNull = s -> s != null;`, which line of code is an equivalent logical operation?",
        explanation: "The `Predicate.not(Predicate target)` static method (Java 11+) is the modern way to negate a predicate. The `negate()` method is an instance method that returns the logical negation.",
        answers: [
            { text: "`notNull.negate().test(s)`", correct: false, rationale: "Incorrect, this would test `s == null`." },
            { text: "`notNull.and(s -> true)`", correct: false, rationale: "Incorrect, `and` keeps the original logic." },
            { text: "`s -> s == null`", correct: true, rationale: "This is the logical opposite of the original." },
            { text: "`Predicate.isEqual(s)`", correct: false, rationale: "Incorrect, `isEqual` compares against a fixed object." },
        ]
    },
    {
        question: "When using `Predicate.isEqual(T targetRef)`, what is being compared between the stream element and the target reference?",
        explanation: "The `isEqual()` static method creates a predicate that checks if the element being tested (`t`) is equal to the supplied target reference (`targetRef`). This comparison uses the `Objects.equals(targetRef, t)` method, which handles `null` checks and then falls back to `targetRef.equals(t)` if both are non-null.",
        answers: [
            { text: "Reference equality (`==`).", correct: false, rationale: "Incorrect, uses `equals()`." },
            { text: "The hashCode of both objects.", correct: false, rationale: "Incorrect." },
            { text: "Value equality using the `equals()` method (correctly handling nulls).", correct: true, },
            { text: "The length of the element's `toString()` output.", correct: false, rationale: "Incorrect." },
        ]
    }



];

// DOM Elements
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

// Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;

// --- Core Functions ---

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    // --- LOGIC TO DISPLAY CODE SNIPPET (Correctly placed) ---
    if (currentQuestion.codeSnippet) {
        const codePre = document.createElement("pre");
        codePre.textContent = currentQuestion.codeSnippet.trim();
        // Insert the code block immediately after the question text (questionElement)
        questionElement.insertAdjacentElement('afterend', codePre);
    }

    // --- CORRECT LOGIC: ITERATE OVER ANSWERS TO CREATE BUTTONS ---
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        // Store the correctness data on the button
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
    // ------------------------------------------------------------
}


function resetState() {
    nextButton.style.display = "none";
    // Remove all answer buttons AND the explanation (if it exists)
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
    // Remove explanation element if it exists
    const existingExplanation = document.getElementById('explanation-text');
    if (existingExplanation) {
        existingExplanation.remove();
    }
    const codeSnippetElement = questionElement.nextElementSibling;
    if (codeSnippetElement && codeSnippetElement.tagName === 'PRE') {
        codeSnippetElement.remove();
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    // 1. Disable all buttons after one answer is selected
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct"); // Highlight the correct answer
        }
        button.disabled = true;
    });

    // 2. DISPLAY THE EXPLANATION
    const explanationText = document.createElement('p');
    explanationText.id = 'explanation-text';
    explanationText.innerHTML = `**Explanation:** ${questions[currentQuestionIndex].explanation}`;
    explanationText.style.cssText = "margin-top: 15px; padding: 10px; background-color: #f7f7f7; border-left: 5px solid #008CBA; font-size: 14px;";

    // Insert the explanation before the next button
    answerButtons.parentNode.insertBefore(explanationText, nextButton);

    // 3. Show the Next button
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Event Listener for the Next/Play Again button
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz(); // Restart the quiz
    }
});

// Start the Quiz on Load
startQuiz();