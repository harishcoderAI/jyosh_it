import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './InterviewQuestions.css';

const LEVELS = ['Beginner', 'Intermediate', 'Senior'];

const LEVEL_META = {
  Beginner:     { color: '#27ae60', bg: '#eafaf1', label: '🟢 Beginner',     free: true  },
  Intermediate: { color: '#f5a623', bg: '#fff8e1', label: '🟡 Intermediate', free: false },
  Senior:       { color: '#e94560', bg: '#fdf5f7', label: '🔴 Senior',       free: false },
};

const data = {
  'JavaScript Full Stack': {
    icon: '⚡',
    levels: {
      Beginner: [
        { q: 'What is the difference between var, let, and const?', a: 'var is function-scoped and hoisted. let and const are block-scoped. const cannot be reassigned, while let can.' },
        { q: 'What is the difference between == and ===?', a: '== checks value with type coercion. === checks both value and type strictly.' },
        { q: 'What is a function in JavaScript?', a: 'A function is a reusable block of code that performs a specific task, defined with the function keyword or as an arrow function.' },
        { q: 'What are arrow functions?', a: 'Arrow functions have a shorter syntax and do not have their own this. They inherit this from the enclosing scope.' },
        { q: 'What is the difference between null and undefined?', a: 'undefined means a variable is declared but not assigned. null is an intentional absence of value.' },
        { q: 'What is an array in JavaScript?', a: 'An array is an ordered list of values stored in a single variable, accessed by index starting from 0.' },
        { q: 'What is the DOM?', a: 'The DOM (Document Object Model) is a tree-like representation of an HTML document that JavaScript can read and manipulate.' },
        { q: 'What is React?', a: 'React is a JavaScript library for building user interfaces using reusable components.' },
      ],
      Intermediate: [
        { q: 'What is a closure in JavaScript?', a: 'A closure is a function that retains access to its outer scope even after the outer function has returned.' },
        { q: 'What is event delegation?', a: 'Event delegation attaches a single listener to a parent element to handle events from children using event bubbling.' },
        { q: 'What are Promises and async/await?', a: 'Promises represent future values. async/await is syntactic sugar over Promises making async code look synchronous.' },
        { q: 'What is the event loop?', a: 'The event loop checks the call stack and callback queue, pushing callbacks when the stack is empty, enabling non-blocking behavior.' },
        { q: 'What is the Virtual DOM?', a: 'The Virtual DOM is an in-memory representation of the real DOM. React diffs it to update only necessary parts.' },
        { q: 'What are React Hooks?', a: 'Hooks like useState, useEffect, and useContext let you use state and lifecycle features in functional components.' },
        { q: 'What is middleware in Express?', a: 'Middleware functions have access to req, res, and next. They execute in order and can modify the request/response cycle.' },
        { q: 'What is JWT authentication?', a: 'JWT is a compact token with encoded user data sent with requests to verify identity without server-side sessions.' },
      ],
      Senior: [
        { q: 'How does JavaScript handle memory management and garbage collection?', a: 'JavaScript uses automatic garbage collection via mark-and-sweep. Objects unreachable from the root are collected. Memory leaks occur with lingering references in closures, global variables, or detached DOM nodes.' },
        { q: 'What are Web Workers and when would you use them?', a: 'Web Workers run scripts in background threads separate from the main thread, preventing UI blocking for CPU-intensive tasks like data processing or image manipulation.' },
        { q: 'Explain the React reconciliation algorithm.', a: 'React uses a diffing algorithm on the Virtual DOM tree. It compares old and new trees, updates only changed nodes, and uses keys to efficiently reorder list items.' },
        { q: 'What is server-side rendering (SSR) vs client-side rendering (CSR)?', a: 'SSR renders HTML on the server for faster initial load and better SEO. CSR renders in the browser for richer interactivity. Next.js supports both.' },
        { q: 'How would you optimize a slow Node.js API?', a: 'Use clustering, caching (Redis), database indexing, connection pooling, async I/O, pagination, and profiling with tools like clinic.js.' },
        { q: 'What is the difference between horizontal and vertical scaling?', a: 'Vertical scaling adds more resources to one server. Horizontal scaling adds more servers. Horizontal is preferred for high availability and fault tolerance.' },
      ],
    },
  },
  'Java Full Stack': {
    icon: '☕',
    levels: {
      Beginner: [
        { q: 'What are the four pillars of OOP?', a: 'Encapsulation, Abstraction, Inheritance, and Polymorphism.' },
        { q: 'What is the difference between == and .equals() in Java?', a: '== compares object references. .equals() compares the actual content/values of objects.' },
        { q: 'What is a class and an object in Java?', a: 'A class is a blueprint. An object is an instance of a class with its own state and behavior.' },
        { q: 'What is the difference between int and Integer in Java?', a: 'int is a primitive type. Integer is a wrapper class that allows null values and provides utility methods.' },
        { q: 'What is exception handling in Java?', a: 'Exception handling uses try, catch, finally, throw, and throws to handle runtime errors gracefully.' },
        { q: 'What is Spring Boot?', a: 'Spring Boot simplifies Spring application development with auto-configuration, embedded servers, and opinionated defaults.' },
        { q: 'What is a REST API?', a: 'A REST API uses HTTP methods (GET, POST, PUT, DELETE) to perform CRUD operations on resources identified by URLs.' },
        { q: 'What is Maven?', a: 'Maven is a build automation tool for Java that manages dependencies, compiles code, and packages applications.' },
      ],
      Intermediate: [
        { q: 'What is the difference between abstract class and interface?', a: 'Abstract classes can have implementations and state. Interfaces define a contract. A class can implement multiple interfaces but extend only one abstract class.' },
        { q: 'What is dependency injection?', a: 'DI is a pattern where objects receive dependencies from an external source rather than creating them, promoting loose coupling.' },
        { q: 'What is the Java Collections Framework?', a: 'A set of classes and interfaces like List, Set, Map, Queue providing reusable data structures and algorithms.' },
        { q: 'What is Spring Data JPA?', a: 'Spring Data JPA simplifies database access by providing repository interfaces that auto-generate CRUD and query methods.' },
        { q: 'What is lazy vs eager loading in Hibernate?', a: 'Lazy loading fetches related data only when accessed. Eager loading fetches all related data immediately with the parent entity.' },
        { q: 'What are Java Streams?', a: 'Streams (Java 8+) allow functional-style operations on collections like filter, map, reduce, and collect.' },
        { q: 'What is the difference between @Component, @Service, and @Repository?', a: '@Component is generic. @Service marks business logic. @Repository marks data access layers and adds exception translation.' },
        { q: 'What is multithreading in Java?', a: 'Multithreading allows concurrent execution of threads. Java supports it via the Thread class, Runnable, and ExecutorService.' },
      ],
      Senior: [
        { q: 'How does the JVM work internally?', a: 'The JVM loads bytecode via ClassLoader, verifies it, interprets or JIT-compiles it, manages memory via heap/stack, and runs garbage collection.' },
        { q: 'What are design patterns and name commonly used ones in Spring?', a: 'Design patterns are reusable solutions. Spring uses Singleton (beans), Factory (BeanFactory), Proxy (AOP), Template Method (JdbcTemplate), and Observer (ApplicationEvents).' },
        { q: 'How would you design a microservices architecture with Spring Boot?', a: 'Use Spring Boot for each service, Spring Cloud for service discovery (Eureka), API Gateway, Config Server, Feign for inter-service calls, and a message broker like Kafka for async communication.' },
        { q: 'What is the N+1 query problem and how do you fix it?', a: 'N+1 occurs when fetching a list of entities triggers N additional queries for related data. Fix with JOIN FETCH, @EntityGraph, or batch fetching in Hibernate.' },
        { q: 'Explain CQRS and Event Sourcing.', a: 'CQRS separates read and write models. Event Sourcing stores state changes as a sequence of events rather than current state, enabling full audit trails and replay.' },
        { q: 'How do you secure a Spring Boot REST API?', a: 'Use Spring Security with JWT or OAuth2, HTTPS, CORS configuration, input validation, rate limiting, and role-based access control (@PreAuthorize).' },
      ],
    },
  },
  'Cloud & DevOps': {
    icon: '☁️',
    levels: {
      Beginner: [
        { q: 'What is Cloud Computing?', a: 'Cloud computing delivers computing services like servers, storage, databases, and networking over the internet on a pay-as-you-go basis.' },
        { q: 'What is AWS EC2?', a: 'EC2 (Elastic Compute Cloud) provides resizable virtual servers in the cloud with various instance types.' },
        { q: 'What is S3?', a: 'S3 (Simple Storage Service) is object storage for storing and retrieving any amount of data, used for backups and static websites.' },
        { q: 'What is Docker?', a: 'Docker is a platform for building and running applications in containers — lightweight, portable, isolated environments.' },
        { q: 'What is the difference between a Docker image and a container?', a: 'An image is a read-only blueprint. A container is a running instance of an image.' },
        { q: 'What is CI/CD?', a: 'CI automates code integration and testing. CD automates releasing code to staging or production.' },
        { q: 'What is a VPC?', a: 'A VPC (Virtual Private Cloud) is a logically isolated network in AWS with full control over IP ranges, subnets, and routing.' },
        { q: 'What is Linux?', a: 'Linux is an open-source operating system widely used in servers and cloud environments for its stability and security.' },
      ],
      Intermediate: [
        { q: 'What is the difference between IAM roles and IAM users?', a: 'IAM users have long-term credentials for people or apps. IAM roles provide temporary access assumed by services or applications.' },
        { q: 'What is Kubernetes?', a: 'Kubernetes is a container orchestration platform that automates deployment, scaling, and management of containerized applications.' },
        { q: 'What is a Pod in Kubernetes?', a: 'A Pod is the smallest deployable unit in Kubernetes, containing one or more containers sharing network and storage.' },
        { q: 'What is a Dockerfile?', a: 'A Dockerfile is a text file with instructions to build a Docker image, defining the base image, dependencies, and commands.' },
        { q: 'What is Auto Scaling in AWS?', a: 'Auto Scaling automatically adjusts the number of EC2 instances based on demand, ensuring availability and cost efficiency.' },
        { q: 'What is Terraform?', a: 'Terraform is an Infrastructure as Code tool that lets you define and provision cloud infrastructure using declarative configuration files.' },
        { q: 'What is Jenkins?', a: 'Jenkins is an open-source automation server used to build CI/CD pipelines for testing and deploying applications.' },
        { q: 'What is the difference between RDS and DynamoDB?', a: 'RDS is a managed relational database. DynamoDB is a fully managed NoSQL key-value and document database.' },
      ],
      Senior: [
        { q: 'How would you design a highly available architecture on AWS?', a: 'Use multi-AZ deployments, Auto Scaling Groups, ALB for load balancing, RDS Multi-AZ, S3 for static assets, CloudFront CDN, Route 53 health checks, and disaster recovery with cross-region replication.' },
        { q: 'What is the difference between blue-green and canary deployments?', a: 'Blue-green switches all traffic at once between two identical environments. Canary gradually shifts a small percentage to the new version, reducing risk.' },
        { q: 'How do you secure a Kubernetes cluster?', a: 'Use RBAC, network policies, pod security standards, secrets management (Vault), image scanning, namespace isolation, and audit logging.' },
        { q: 'What is GitOps and how does it work?', a: 'GitOps uses Git as the single source of truth for infrastructure and application state. Tools like ArgoCD or Flux sync the cluster state to match the Git repository.' },
        { q: 'How would you reduce AWS costs in a production environment?', a: 'Use Reserved/Spot instances, right-size resources, enable S3 lifecycle policies, use Auto Scaling, delete unused resources, and monitor with Cost Explorer.' },
        { q: 'Explain service mesh and when you would use Istio.', a: 'A service mesh manages service-to-service communication. Istio provides traffic management, mTLS security, observability, and circuit breaking without changing application code.' },
      ],
    },
  },
  'Data Science': {
    icon: '🤖',
    levels: {
      Beginner: [
        { q: 'What is Data Science?', a: 'Data Science is the field of extracting insights from structured and unstructured data using statistics, programming, and machine learning.' },
        { q: 'What is the difference between a list and a tuple in Python?', a: 'Lists are mutable. Tuples are immutable. Tuples are faster and used for fixed data.' },
        { q: 'What is Pandas?', a: 'Pandas is a Python library for data manipulation and analysis, providing DataFrame and Series structures.' },
        { q: 'What is NumPy?', a: 'NumPy is a Python library for numerical computing, providing fast multi-dimensional arrays and mathematical functions.' },
        { q: 'What is the difference between supervised and unsupervised learning?', a: 'Supervised learning trains on labeled data. Unsupervised learning finds patterns in unlabeled data.' },
        { q: 'What is a DataFrame?', a: 'A DataFrame is a 2D labeled data structure in Pandas, similar to a spreadsheet or SQL table, with rows and columns.' },
        { q: 'What is data cleaning?', a: 'Data cleaning is the process of fixing or removing incorrect, corrupted, duplicate, or missing data from a dataset.' },
        { q: 'What is a confusion matrix?', a: 'A confusion matrix shows TP, TN, FP, FN counts for a classification model to evaluate accuracy, precision, recall, and F1 score.' },
      ],
      Intermediate: [
        { q: 'What is overfitting and how do you prevent it?', a: 'Overfitting is when a model performs well on training data but poorly on new data. Prevent with cross-validation, regularization, dropout, and more data.' },
        { q: 'What is the bias-variance tradeoff?', a: 'Bias is error from wrong assumptions (underfitting). Variance is sensitivity to training data (overfitting). Balance both for optimal performance.' },
        { q: 'What are Python generators?', a: 'Generators yield values one at a time using the yield keyword, enabling lazy evaluation and memory efficiency.' },
        { q: 'What is feature engineering?', a: 'Feature engineering creates, transforms, or selects input variables to improve model performance.' },
        { q: 'What is cross-validation?', a: 'Cross-validation splits data into k folds, trains on k-1 and tests on the remaining fold, repeated k times for reliable performance estimates.' },
        { q: 'What is the difference between classification and regression?', a: 'Classification predicts discrete categories. Regression predicts continuous values.' },
        { q: 'What is PCA?', a: 'PCA (Principal Component Analysis) reduces dimensionality by transforming features into principal components that capture maximum variance.' },
        { q: 'What is a neural network?', a: 'A neural network is layers of interconnected nodes that learn patterns from data through forward and backward propagation.' },
      ],
      Senior: [
        { q: 'How do you handle class imbalance in a dataset?', a: 'Use oversampling (SMOTE), undersampling, class weights in the loss function, ensemble methods like BalancedRandomForest, or generate synthetic data with GANs.' },
        { q: 'Explain the difference between bagging and boosting.', a: 'Bagging trains models in parallel on random subsets and averages results (Random Forest). Boosting trains sequentially, each model correcting the previous one (XGBoost, AdaBoost).' },
        { q: 'How would you deploy a machine learning model to production?', a: 'Containerize with Docker, expose via REST API (FastAPI/Flask), use CI/CD pipelines, monitor with MLflow or Prometheus, implement A/B testing, and set up model drift detection.' },
        { q: 'What is the difference between CNN and RNN?', a: 'CNNs use convolutional layers for spatial data like images. RNNs use recurrent connections for sequential data like text and time series. LSTMs solve the vanishing gradient problem in RNNs.' },
        { q: 'What is transfer learning and when would you use it?', a: 'Transfer learning uses a pre-trained model fine-tuned for a specific task. Use it when you have limited data or compute, leveraging models like BERT, ResNet, or GPT.' },
        { q: 'How do you detect and handle data drift in production ML models?', a: 'Monitor input feature distributions using statistical tests (KS test, PSI). Use tools like Evidently AI or WhyLogs. Retrain models when drift exceeds thresholds.' },
      ],
    },
  },
};

export default function InterviewQuestions() {
  const courses = Object.keys(data);
  const [activeCourse, setActiveCourse] = useState(courses[0]);
  const [activeLevel, setActiveLevel] = useState('Beginner');
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  const levelMeta = LEVEL_META[activeLevel];
  const isLocked = !levelMeta.free && !user;

  const questions = (data[activeCourse].levels[activeLevel] || []).filter(
    (q) =>
      q.q.toLowerCase().includes(search.toLowerCase()) ||
      q.a.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (i) => {
    if (isLocked) return;
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="iq-page">
      <div className="iq-hero">
        <h1>Interview <span>Questions</span></h1>
        <p>Prepare for your next IT interview with curated questions from all our courses</p>
        <input
          className="iq-search"
          placeholder="🔍  Search questions..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setOpenIndex(null); }}
        />
      </div>

      <div className="iq-body">
        {/* Course Tabs */}
        <div className="iq-tabs">
          {courses.map((c) => (
            <button
              key={c}
              className={`iq-tab ${activeCourse === c ? 'active' : ''}`}
              onClick={() => { setActiveCourse(c); setOpenIndex(null); setSearch(''); }}
            >
              <span>{data[c].icon}</span> {c}
            </button>
          ))}
        </div>

        {/* Level Tabs */}
        <div className="iq-levels">
          {LEVELS.map((lvl) => {
            const meta = LEVEL_META[lvl];
            const locked = !meta.free && !user;
            return (
              <button
                key={lvl}
                className={`iq-level-btn ${activeLevel === lvl ? 'active' : ''} level-${lvl.toLowerCase()}`}
                onClick={() => { setActiveLevel(lvl); setOpenIndex(null); }}
              >
                {meta.label}
                {locked && <span className="iq-level-lock"> 🔒</span>}
              </button>
            );
          })}
        </div>

        {/* Lock Banner for locked levels */}
        {isLocked && (
          <div className="iq-lock-banner">
            <span className="iq-lock-icon">🔒</span>
            <div>
              <strong>{activeLevel} level is locked</strong>
              <p>Please <Link to="/login">login</Link> or <Link to="/register">create a free account</Link> to unlock Intermediate &amp; Senior questions.</p>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="iq-content">
          {questions.length === 0 ? (
            <div className="iq-no-results">No questions found{search ? ` for "${search}"` : ''}.</div>
          ) : (
            <div className="iq-list">
              {questions.map((item, i) => {
                const isOpen = !isLocked && openIndex === i;
                return (
                  <div className={`iq-item ${isOpen ? 'open' : ''} ${isLocked ? 'locked' : ''}`} key={i}>
                    <button className="iq-question" onClick={() => toggle(i)}>
                      <span className="iq-q-num">{i + 1}.</span>
                      <span>{item.q}</span>
                      <span className="iq-chevron">{isLocked ? '🔒' : isOpen ? '▲' : '▼'}</span>
                    </button>
                    {isOpen && <div className="iq-answer">{item.a}</div>}
                    {isLocked && (
                      <div className="iq-locked-answer">
                        <span>🔒</span>
                        <p>Answer locked. <Link to="/login">Login</Link> to unlock.</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
