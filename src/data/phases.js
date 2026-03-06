export const phases = [
  {
    id: 1,
    title: "OOP",
    icon: "🧱",
    color: "#6366f1",
    topics: [
      {
        title: "Classes & Objects",
        content: [
          { type: "text", text: "Object-Oriented Programming organizes code around objects — entities that bundle data and behavior together." },
          { type: "heading", text: "Key Concepts" },
          { type: "bullet", label: "Class", text: "A blueprint for creating objects (e.g., Car)" },
          { type: "bullet", label: "Object", text: "An instance of a class (e.g., myCar = new Car())" },
          { type: "bullet", label: "Properties", text: "Data held by an object (e.g., color, speed)" },
          { type: "bullet", label: "Methods", text: "Functions attached to an object (e.g., drive(), stop())" },
          { type: "code", text: `class Car {\n  constructor(color, speed) {\n    this.color = color;\n    this.speed = speed;\n  }\n  drive() { return "Vroom!"; }\n}\nconst myCar = new Car("red", 100);` },
          { type: "tip", text: "Think of a class as a cookie cutter and objects as the cookies — same shape, different details." }
        ]
      },
      {
        title: "Encapsulation",
        content: [
          { type: "text", text: "Encapsulation means hiding internal implementation details and only exposing what's necessary through a public interface." },
          { type: "heading", text: "Why it matters" },
          { type: "bullet", label: "Safety", text: "Prevents outside code from accidentally breaking internal state" },
          { type: "bullet", label: "Simplicity", text: "Users of your class only need to know what it does, not how" },
          { type: "bullet", label: "Maintainability", text: "You can change internals without breaking external code" },
          { type: "code", text: `class BankAccount {\n  #balance = 0;\n  deposit(amount) { this.#balance += amount; }\n  getBalance() { return this.#balance; }\n}` },
          { type: "tip", text: "The TV remote is a perfect example — you press buttons without knowing the electronics inside." }
        ]
      },
      {
        title: "Inheritance & Polymorphism",
        content: [
          { type: "text", text: "Inheritance lets a child class reuse code from a parent. Polymorphism allows the same method name to behave differently depending on the object." },
          { type: "heading", text: "Inheritance" },
          { type: "bullet", label: "extends", text: "Child class inherits all properties and methods of parent" },
          { type: "bullet", label: "super()", text: "Calls the parent class constructor" },
          { type: "heading", text: "Polymorphism" },
          { type: "bullet", label: "Method Overriding", text: "Child redefines a method from the parent" },
          { type: "code", text: `class Animal {\n  speak() { return "..."; }\n}\nclass Dog extends Animal {\n  speak() { return "Woof!"; }\n}\nclass Cat extends Animal {\n  speak() { return "Meow!"; }\n}` },
          { type: "tip", text: "Polymorphism means 'many forms' — same interface, different behavior." }
        ]
      },
      {
        title: "Abstraction",
        content: [
          { type: "text", text: "Abstraction means exposing only the relevant parts of an object and hiding complexity beneath a clean interface." },
          { type: "heading", text: "Key Ideas" },
          { type: "bullet", label: "Abstract Interface", text: "Define what an object can do, not how it does it" },
          { type: "bullet", label: "Implementation Hiding", text: "Complexity lives inside; outside code stays clean" },
          { type: "bullet", label: "Real-world analogy", text: "You drive a car using the wheel and pedals — you don't manage the engine internals" },
          { type: "code", text: `class EmailService {\n  send(to, message) {\n    // complex SMTP logic hidden here\n    console.log(\`Sent to \${to}\`);\n  }\n}\nconst mailer = new EmailService();\nmailer.send("user@email.com", "Hello!");` },
          { type: "tip", text: "Good abstraction means a new developer can use your class without reading its source code." }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Data Structures",
    icon: "📦",
    color: "#ec4899",
    topics: [
      {
        title: "Arrays & Strings",
        content: [
          { type: "text", text: "Arrays store ordered collections of elements, each accessible by index starting at 0. Strings are essentially arrays of characters." },
          { type: "heading", text: "Complexity" },
          { type: "bullet", label: "Access", text: "O(1) — instant by index" },
          { type: "bullet", label: "Search", text: "O(n) — may need to scan all elements" },
          { type: "bullet", label: "Insert/Delete", text: "O(n) — shifting elements is costly" },
          { type: "code", text: `const fruits = ["apple", "banana", "cherry"];\nconsole.log(fruits[0]); // "apple"\nfruits.push("mango");\nfruits.pop();\nfruits.splice(1, 1);` },
          { type: "tip", text: "Get very comfortable with map, filter, reduce, and splice. They solve 80% of array problems." }
        ]
      },
      {
        title: "Linked Lists, Stacks & Queues",
        content: [
          { type: "text", text: "These linear structures each solve a different ordering problem." },
          { type: "heading", text: "Linked List" },
          { type: "bullet", label: "Structure", text: "Nodes connected by pointers — no random access" },
          { type: "bullet", label: "Strength", text: "O(1) insert/delete at head or tail" },
          { type: "heading", text: "Stack (LIFO)" },
          { type: "bullet", label: "Operations", text: "push(), pop(), peek()" },
          { type: "bullet", label: "Use cases", text: "Undo/redo, call stack, expression parsing" },
          { type: "heading", text: "Queue (FIFO)" },
          { type: "bullet", label: "Operations", text: "enqueue(), dequeue()" },
          { type: "bullet", label: "Use cases", text: "Task scheduling, print queues, BFS traversal" },
          { type: "tip", text: "JavaScript's call stack IS a stack — every function call is pushed on and popped off as it returns." }
        ]
      },
      {
        title: "Trees & Hash Maps",
        content: [
          { type: "text", text: "Trees and Hash Maps are used in almost every real-world system." },
          { type: "heading", text: "Binary Search Tree (BST)" },
          { type: "bullet", label: "Rule", text: "Left child < Root < Right child" },
          { type: "bullet", label: "Search", text: "O(log n) — halves the search space each step" },
          { type: "bullet", label: "Use cases", text: "Sorted data, databases, file systems" },
          { type: "heading", text: "Hash Map" },
          { type: "bullet", label: "Structure", text: "Key-value pairs with O(1) average lookup" },
          { type: "bullet", label: "Use cases", text: "Caching, frequency counting, fast lookups" },
          { type: "code", text: `const map = new Map();\nmap.set("name", "Alex");\nmap.get("name"); // "Alex"\nmap.has("role"); // false` },
          { type: "tip", text: "When you need fast lookups, always reach for a Hash Map first." }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "React Native",
    icon: "📱",
    color: "#06b6d4",
    topics: [
      {
        title: "Components & JSX",
        content: [
          { type: "text", text: "React Native apps are built by composing components — small, reusable pieces of UI written in JSX." },
          { type: "heading", text: "Core Concepts" },
          { type: "bullet", label: "Component", text: "A function that returns UI. Everything is a component." },
          { type: "bullet", label: "Props", text: "Data passed into a component from its parent" },
          { type: "bullet", label: "JSX", text: "Write UI structure directly in JavaScript" },
          { type: "bullet", label: "Core elements", text: "View, Text, TouchableOpacity, Image, ScrollView" },
          { type: "code", text: `const Greeting = ({ name }) => (\n  <View style={styles.container}>\n    <Text>Hello, {name}!</Text>\n  </View>\n);` },
          { type: "tip", text: "Think of components like LEGO bricks — small, reusable pieces you combine to build big things." }
        ]
      },
      {
        title: "useState Hook",
        content: [
          { type: "text", text: "useState adds reactive state to a component. When state changes, React automatically re-renders the UI." },
          { type: "heading", text: "Rules of useState" },
          { type: "bullet", label: "Never mutate directly", text: "Always use the setter function" },
          { type: "bullet", label: "Local by default", text: "State belongs to one component unless shared" },
          { type: "bullet", label: "Initial value", text: "Passed as the argument to useState(initialValue)" },
          { type: "code", text: `const [count, setCount] = useState(0);\n\n<Button\n  title="+"\n  onPress={() => setCount(count + 1)}\n/>` },
          { type: "tip", text: "If something on screen needs to change dynamically, it needs state." }
        ]
      },
      {
        title: "useEffect Hook",
        content: [
          { type: "text", text: "useEffect runs side effects after a component renders — like fetching data, subscriptions, or timers." },
          { type: "heading", text: "Dependency Array" },
          { type: "bullet", label: "[]", text: "Runs once when the component mounts" },
          { type: "bullet", label: "[value]", text: "Runs whenever 'value' changes" },
          { type: "bullet", label: "No array", text: "Runs after every render (use carefully)" },
          { type: "code", text: `useEffect(() => {\n  fetch('/api/user')\n    .then(r => r.json())\n    .then(data => setUser(data));\n}, []);` },
          { type: "tip", text: "Think of useEffect as: 'after this renders, go do this thing.'" }
        ]
      },
      {
        title: "useRef & Custom Hooks",
        content: [
          { type: "text", text: "useRef stores a mutable value without triggering re-renders. Custom Hooks let you extract and reuse stateful logic." },
          { type: "heading", text: "useRef" },
          { type: "bullet", label: "DOM/Element access", text: "Reference a native element directly" },
          { type: "bullet", label: "Mutable container", text: "Store any value without causing re-renders" },
          { type: "heading", text: "Custom Hooks" },
          { type: "bullet", label: "Naming", text: "Must start with 'use' (e.g., useFetch, useForm)" },
          { type: "bullet", label: "Purpose", text: "Extract repeated hook logic into a reusable function" },
          { type: "code", text: `const useFetch = (url) => {\n  const [data, setData] = useState(null);\n  useEffect(() => {\n    fetch(url).then(r => r.json()).then(setData);\n  }, [url]);\n  return data;\n};` },
          { type: "tip", text: "When you copy the same hook logic into a third component, extract it into a custom hook." }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "System Design",
    icon: "🏗️",
    color: "#f59e0b",
    topics: [
      {
        title: "Client-Server & REST APIs",
        content: [
          { type: "text", text: "Most modern apps follow a client-server architecture. The client requests data and the server responds via APIs." },
          { type: "heading", text: "REST API Methods" },
          { type: "bullet", label: "GET", text: "Retrieve data" },
          { type: "bullet", label: "POST", text: "Create new data" },
          { type: "bullet", label: "PUT/PATCH", text: "Update existing data" },
          { type: "bullet", label: "DELETE", text: "Remove data" },
          { type: "heading", text: "Status Codes" },
          { type: "bullet", label: "2xx", text: "Success (200 OK, 201 Created)" },
          { type: "bullet", label: "4xx", text: "Client error (400 Bad Request, 404 Not Found)" },
          { type: "bullet", label: "5xx", text: "Server error (500 Internal Server Error)" },
          { type: "tip", text: "Every app you love — Instagram, Uber, Spotify — is powered by APIs." }
        ]
      },
      {
        title: "Databases",
        content: [
          { type: "text", text: "Databases persist your data. Choosing the right type matters for your app's scale and structure." },
          { type: "heading", text: "SQL (Relational)" },
          { type: "bullet", label: "Structure", text: "Tables with rows and columns, strict schema" },
          { type: "bullet", label: "Examples", text: "PostgreSQL, MySQL, SQLite" },
          { type: "bullet", label: "Best for", text: "Structured data with clear relationships" },
          { type: "heading", text: "NoSQL" },
          { type: "bullet", label: "Structure", text: "Flexible, schema-less documents or key-values" },
          { type: "bullet", label: "Examples", text: "MongoDB, Firebase, Redis" },
          { type: "bullet", label: "Best for", text: "Rapidly changing data or massive scale" },
          { type: "tip", text: "For beginner projects, start with Firebase or SQLite — no server setup required." }
        ]
      },
      {
        title: "Scalability Basics",
        content: [
          { type: "text", text: "Scalability is about making your system handle growth — more users, more data, more requests." },
          { type: "heading", text: "Key Strategies" },
          { type: "bullet", label: "Vertical Scaling", text: "Upgrade the server (more CPU/RAM)" },
          { type: "bullet", label: "Horizontal Scaling", text: "Add more servers + a load balancer" },
          { type: "bullet", label: "Caching", text: "Store frequent results in fast memory (Redis)" },
          { type: "bullet", label: "CDN", text: "Serve static assets from servers near the user" },
          { type: "tip", text: "Don't over-engineer early. Build simple first — optimize only when you hit real problems." }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Soft Skills & Career",
    icon: "🚀",
    color: "#10b981",
    topics: [
      {
        title: "Git & Version Control",
        content: [
          { type: "text", text: "Git is how every professional team tracks code changes and collaborates." },
          { type: "heading", text: "Essential Commands" },
          { type: "code", text: `git init              # start a repo\ngit add .             # stage all changes\ngit commit -m "msg"   # save a snapshot\ngit push              # upload to GitHub\ngit pull              # download latest\ngit branch feature    # new branch\ngit merge feature     # merge into main` },
          { type: "heading", text: "Professional Workflow" },
          { type: "bullet", label: "Branch", text: "Create a new branch for every feature or fix" },
          { type: "bullet", label: "Commit", text: "Small, focused commits with clear messages" },
          { type: "bullet", label: "PR", text: "Open a Pull Request for team review before merging" },
          { type: "tip", text: "Good commit messages are a superpower — write them for the person debugging this in 6 months." }
        ]
      },
      {
        title: "Clean Code & Code Reviews",
        content: [
          { type: "text", text: "Writing readable code is as important as making it work. Code is read far more often than it's written." },
          { type: "heading", text: "Clean Code Principles" },
          { type: "bullet", label: "Meaningful names", text: "getUserById() beats func1()" },
          { type: "bullet", label: "Single Responsibility", text: "One function, one job — no more" },
          { type: "bullet", label: "Return early", text: "Avoid deep nesting with guard clauses" },
          { type: "bullet", label: "Comment the why", text: "Not the what — explain decisions, not mechanics" },
          { type: "heading", text: "Code Review Etiquette" },
          { type: "bullet", label: "Review logic", text: "Not the person — keep it professional" },
          { type: "bullet", label: "Ask questions", text: "Suggest, don't demand" },
          { type: "bullet", label: "Accept feedback", text: "Every review is a free lesson" },
          { type: "tip", text: "Read your code as if a stranger will maintain it — because one day, that stranger will be you." }
        ]
      },
      {
        title: "Resume, Interviews & Growth",
        content: [
          { type: "text", text: "Technical skills get you in the door — communication and strategy get you the offer and the promotions." },
          { type: "heading", text: "Resume Tips" },
          { type: "bullet", label: "Lead with impact", text: "Built X that improved Y by Z% — numbers matter" },
          { type: "bullet", label: "Projects", text: "2-3 personal projects with GitHub links" },
          { type: "bullet", label: "Keep it 1 page", text: "As a beginner, brevity signals clarity" },
          { type: "heading", text: "Interview Prep" },
          { type: "bullet", label: "DSA", text: "Practice LeetCode Easy → Medium problems daily" },
          { type: "bullet", label: "Know your projects", text: "Be ready to explain every decision you made" },
          { type: "bullet", label: "Behavioral", text: "Use STAR format: Situation, Task, Action, Result" },
          { type: "heading", text: "Long-Term Growth" },
          { type: "bullet", label: "Build things", text: "Projects > tutorials. Learning by doing sticks." },
          { type: "bullet", label: "Learn in public", text: "Blog, tweet, share on GitHub — it compounds fast" },
          { type: "bullet", label: "Consistency", text: "1 hour daily beats 10 hours once a week, every time" },
          { type: "tip", text: "Your first job won't be perfect. Focus on learning velocity, not prestige." }
        ]
      }
    ]
  }
];