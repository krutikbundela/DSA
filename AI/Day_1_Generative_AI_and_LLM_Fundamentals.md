# Day 1 – Generative AI & LLM Fundamentals

**Learning time:** 2 hours  
**Level:** Beginner / Fresher  
**Objective:** Understand the concepts, architecture and real-world applications, without learning implementation or advanced mathematics.

You don't need previous knowledge of Artificial Intelligence, Machine Learning or Python. Throughout these notes, we use examples from ChatGPT, software development and company management systems.

## Learning schedule

| Topic | Time |
|---|---:|
| Generative AI | 15 min |
| LLM fundamentals | 25 min |
| Tokens and context window | 15 min |
| Prompt engineering | 15 min |
| Text embeddings | 20 min |
| Vector databases and semantic search | 20 min |
| AI hallucination | 10 min |
| **Total** | **120 min** |

---

# 1. What is Generative AI?

**Learning time: 15 minutes**

## What is AI?

Artificial Intelligence (AI) is a technology that allows computers to perform tasks that normally require human intelligence.

| Application | What AI does |
|---|---|
| Google Maps | Suggests routes |
| Gmail | Detects spam emails |
| Netflix | Recommends movies |
| Face recognition | Recognizes faces |
| ChatGPT | Processes questions and generates answers |

## What is Generative AI?

Generative AI is a type of Artificial Intelligence that can **generate new content based on user input**. It can generate text, images, videos, audio, programming code and documents.

### Traditional AI vs Generative AI

| Traditional AI | Generative AI |
|---|---|
| Predicts or classifies information | Generates new content |
| Detects spam emails | Writes emails |
| Recognizes images | Creates images |
| Predicts house prices | Generates property descriptions |
| Detects errors | Suggests or generates code fixes |

### Diagram

```text
          Artificial Intelligence
                    │
                    ▼
             Machine Learning
                    │
                    ▼
              Deep Learning
                    │
                    ▼
              Generative AI
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
      Text        Images       Audio
    Generation   Generation   Generation
```

This is a simplified view of modern deep-learning-based generative AI.

## How does Generative AI work?

There are two main stages.

### Stage 1: Training

An AI model learns patterns from large amounts of training data.

```text
    Books + Articles + Code + Documents
                     │
                     ▼
              Training Process
                     │
                     ▼
            Learns Data Patterns
                     │
                     ▼
              Trained AI Model
```

For example, the AI might learn patterns from sentences like:

```text
The sun rises in the east.
The sun sets in the west.
The Earth revolves around the sun.
```

Through training, it learns relationships between words and concepts.

### Stage 2: Inference (using the trained model)

When you ask a question, the trained model uses its learned patterns to generate an answer.

```text
        User Question (Prompt)
                  │
                  ▼
           Trained AI Model
                  │
                  ▼
          Generates Response
                  │
                  ▼
             User Output
```

**Example:** User input: “Write a JavaScript function to add two numbers.”

AI-generated output:

```javascript
function add(a, b) {
    return a + b;
}
```

The AI generates the code using patterns learned during training.

> **Remember:** Generative AI is a category of AI that creates new content.

---

# 2. What is an LLM and How Does It Work?

**Learning time: 25 minutes**

## What is an LLM?

LLM stands for **Large Language Model**. An LLM is an AI model trained on large amounts of data to process language, understand context and generate text.

| Word | Meaning |
|---|---|
| Large | Typically has many parameters and is trained using large datasets |
| Language | Works with human languages and programming languages |
| Model | A trained mathematical system |

### Popular LLMs

| LLM Family | Company |
|---|---|
| GPT | OpenAI |
| Claude | Anthropic |
| Gemini | Google |
| Llama | Meta |
| DeepSeek | DeepSeek |
| Mistral | Mistral AI |

ChatGPT is an application that uses AI models, including LLMs, to communicate with users.

## How does an LLM work?

The fundamental concept behind most modern text-generating LLMs is **next-token prediction**. For simplicity, imagine that it predicts the next word.

### Example

Suppose you enter:

```text
The capital of India is ___
```

The model might calculate probabilities like these:

| Possible next word | Illustrative probability |
|---|---:|
| New | 96% |
| Mumbai | 2% |
| London | 1% |
| Other | 1% |

The model selects a token and then predicts the next one.

```text
The capital of India is
             │
             ▼
            New
             │
             ▼
           Delhi
             │
             ▼
             .
```

Final output: “The capital of India is New Delhi.”

The actual process involves tokens rather than complete words, but the basic idea is the same. The probabilities above are illustrative, not measured model outputs.

## LLM architecture – simplified

```text
       User Input
  "What is JavaScript?"
             │
             ▼
        Tokenization
    Converts text into tokens
             │
             ▼
         Embeddings
   Converts tokens into vectors
             │
             ▼
     Transformer Network
   Processes relationships and context
             │
             ▼
    Next-Token Prediction
             │
             ▼
      Generated Response
```

## What is a Transformer?

A Transformer is a neural network architecture used by most modern LLMs. One of its important mechanisms is called **Attention**, which helps the model determine which parts of the input are relevant to one another.

### Example of Attention

Consider this sentence:

> The developer fixed the bug because it was causing the application to crash.

What does “it” refer to? It refers to the bug.

```text
The developer fixed the BUG because IT was
                         ▲           │
                         └───────────┘

           Related information
```

Attention helps the model process these relationships and understand the context. You don't need to learn Transformer mathematics at this stage.

## What can an LLM do?

| Task | Example |
|---|---|
| Text generation | Write an email |
| Summarization | Summarize a meeting |
| Code generation | Generate a REST API |
| Translation | Translate English into Gujarati |
| Classification | Identify customer complaints |
| Question answering | Explain technical concepts |
| Information extraction | Extract details from invoices |

> **Remember:** An LLM can be considered the language-processing engine behind many AI applications.

---

# 3. LLM Tokens and Context Window

**Learning time: 15 minutes**

## What is a Token?

An LLM does not directly process sentences the same way humans read them. Instead, it breaks the text into smaller units called **tokens**. A token can be a word, part of a word, punctuation or another piece of text.

### Example

```text
Input: "I am learning AI."

              │
              ▼
         Tokenization
              │
              ▼

   ┌───┬────┬──────────┬────┬───┐
   │ I │ am │ learning │ AI │ . │
   └───┴────┴──────────┴────┴───┘
```

This is an illustrative tokenization. The actual token boundaries depend on the model's tokenizer.

A longer word might be divided into multiple tokens.

```text
Understanding
       │
       ▼
Under + standing
```

## Why are tokens important?

Tokens affect the cost of using AI APIs, the amount of information an LLM can process and the length of generated responses.

### Input and output tokens

```text
 User Question                         AI Answer
      │                                    ▲
      ▼                                    │
 Input Tokens ───────► LLM ───────► Output Tokens
```

For example, when developing an application using an AI API, both the data you send and the response you receive may contribute to API usage costs.

## What is a Context Window?

A context window is the maximum amount of information, measured in tokens, that an LLM can process within a particular request or generation context. Think of it as the **working memory of an LLM**.

### Real-life analogy

Imagine you are a developer working at your desk. You have a laptop, requirement document, notebook and project files on your desk. You can refer to everything currently available on your desk, but your desk has limited space. The context window works in a similar way.

```text
┌──────────────────────────────────────┐
│          LLM Context Window          │
│                                      │
│  System Instructions                 │
│  Previous Conversation               │
│  User Question                       │
│  Retrieved Documents                 │
│  Tool Results                        │
│  Generated Response                  │
│                                      │
└──────────────────────────────────────┘
                   │
                   ▼
                  LLM
```

### Example

```text
User: My project name is TaskManager.
AI: Okay.
User: What is my project name?
AI: TaskManager.
```

The AI can answer because the earlier information is available in its context. If that information is no longer included in the context and no separate memory system retrieves it, the AI may not remember it.

## Context Window vs Memory

| Context Window | Persistent Memory |
|---|---|
| Temporary working information | Information stored for future use |
| Available within the current model context | Can be retrieved across conversations |
| Limited by token capacity | Usually managed through external storage |
| Like RAM | Like a hard drive or database |

This distinction will be important when you learn about AI agents and Hermes Agent.

> **Remember:** Tokens are the units of text processed by an LLM, and the context window determines how much information it can work with at once.

---

# 4. Prompt Engineering Basics

**Learning time: 15 minutes**

## What is a Prompt?

A prompt is an instruction, question or information provided to an AI model.

```text
   User ───► Prompt ───► LLM ───► Response
```

For example: “Explain JavaScript.”

## What is Prompt Engineering?

Prompt engineering is the process of designing clear and effective instructions to get better responses from AI.

### Poor prompt

```text
Explain API.
```

The AI does not know your experience level, preferred explanation style or what type of API you mean.

### Better prompt

```text
Explain REST APIs to a beginner software developer.

Use simple English.
Provide a real-world example.
Include a request-response diagram.
Avoid advanced technical terminology.
```

The second prompt gives the AI much clearer requirements.

## Structure of a good prompt

```text
┌─────────────────────────────┐
│  Role                       │
│  Who should the AI act as?  │
├─────────────────────────────┤
│  Task                       │
│  What should it do?         │
├─────────────────────────────┤
│  Context                    │
│  What information matters?  │
├─────────────────────────────┤
│  Constraints                │
│  What rules should it obey? │
├─────────────────────────────┤
│  Output Format              │
│  How should it respond?     │
└─────────────────────────────┘
```

### Practical example

```text
Role:
You are an experienced software developer.

Task:
Review the provided JavaScript code.

Context:
The code is part of an employee management system.

Constraints:
Do not change existing functionality.

Output Format:
Provide the issue, explanation and corrected code.
```

## Types of prompting

### Zero-shot prompting

Giving instructions without providing examples.

```text
Classify this review as Positive or Negative:
"The application is very slow."
```

Output: `Negative`

### One-shot prompting

Providing one example before asking the AI to perform a task.

```text
Example:
"The application is excellent." → Positive

Now classify:
"The application is very slow."
```

Output: `Negative`

### Few-shot prompting

Providing multiple examples.

```text
"Great application." → Positive
"Very slow application." → Negative
"The application is okay." → Neutral

Now classify:
"I really enjoy using this application."
```

Output: `Positive`

## System Prompt vs User Prompt

| System Prompt | User Prompt |
|---|---|
| Defines the AI's overall behavior and rules | Defines the user's current request |
| Usually configured by the application developer | Entered by the end user |
| Example: You are a customer support assistant | Example: How can I reset my password? |

```text
 System Prompt ────────┐
                       │
 User Prompt ──────────┼───► LLM ───► Response
                       │
 Additional Context ───┘
```

System prompts are particularly important in RAG applications, AI workflows and AI agents.

> **Remember:** Better instructions generally lead to more relevant and useful AI responses, although they do not guarantee accuracy.

---

# 5. Text Embeddings

**Learning time: 20 minutes**

This is one of the most important concepts for understanding RAG pipelines.

## What is an Embedding?

An embedding is a numerical representation of information that captures aspects of its meaning and relationships. An embedding model converts text into a collection of numbers called a **vector**.

```text
          "Software Developer"
                    │
                    ▼
            Embedding Model
                    │
                    ▼
       [0.82, 0.15, 0.74, 0.39]
                    │
                    ▼
             Vector Embedding
```

The numbers above are illustrative. Real embeddings often contain hundreds or thousands of numerical values.

## Why do we need embeddings?

Consider these three sentences:

```text
A: I want to purchase a laptop.
B: I want to buy a computer.
C: I like eating pizza.
```

Sentences A and B have similar meanings, even though they use different words. Sentence C has a completely different meaning. An embedding model attempts to capture these differences and similarities.

### Example embeddings

| Text | Illustrative vector |
|---|---|
| Purchase a laptop | `[0.85, 0.72, 0.12]` |
| Buy a computer | `[0.83, 0.75, 0.14]` |
| Eating pizza | `[0.11, 0.23, 0.91]` |

Notice that the first two vectors have similar values.

## Visual representation of embeddings

```text
       Embedding Space (Simplified)

   ▲
   │
   │    ● Apple
   │      ● Banana
   │    ● Mango
   │
   │
   │                  ● Car
   │                    ● Bus
   │                   ● Truck
   │
   │       ● JavaScript
   │         ● Python
   │        ● Java
   │
   └──────────────────────────────►
```

Words and sentences with similar meanings tend to be positioned closer together in the embedding space. This two-dimensional diagram is only an illustration of a usually high-dimensional space.

## Real-world example

Imagine a company has these documents:

| Document ID | Content |
|---|---|
| DOC-001 | Employee leave policy |
| DOC-002 | Salary and payroll information |
| DOC-003 | Employee attendance rules |
| DOC-004 | Work-from-home guidelines |

A user searches:

> How many vacation days can I take?

Even though the user did not mention the exact words “employee leave policy,” embeddings can help identify DOC-001 as the most relevant document.

```text
   "How many vacation days can I take?"
                     │
                     ▼
              Embedding Model
                     │
                     ▼
               Query Vector
                     │
                     ▼
         Compare Document Vectors
                     │
                     ▼
          Employee Leave Policy
```

## Embedding Model vs LLM

| Embedding Model | Generative LLM |
|---|---|
| Converts information into vectors | Generates responses |
| Captures semantic relationships | Processes context and produces language |
| Used for similarity search | Used for question answering |
| Output is numerical | Output is typically text |
| Helps find relevant information | Helps explain relevant information |

> **Remember:** Embeddings convert meaning into numerical representations that computers can compare.

---

# 6. Vector Database and Semantic Search

**Learning time: 20 minutes**

## What is a Vector Database?

A vector database is a database designed to store vector embeddings and efficiently find similar vectors.

As a software developer, you may already be familiar with databases like MySQL, PostgreSQL or MongoDB. A vector database is designed specifically to support similarity-based searches.

### Traditional Database vs Vector Database

| Traditional Database Search | Vector Database Search |
|---|---|
| Stores and queries conventional structured data | Stores and searches vector embeddings |
| Exact matching and filters | Similarity matching |
| Often searches using keywords and conditions | Searches using meaning represented by vectors |
| Example: MySQL | Example: Qdrant |
| Example: SQL queries | Example: Vector similarity queries |

Traditional databases such as PostgreSQL can also support vector search through extensions like pgvector.

## How is data stored in a vector database?

```text
       Company Documents
              │
              ▼
         Text Content
              │
              ▼
        Embedding Model
              │
              ▼
        Vector Embeddings
              │
              ▼
    ┌───────────────────────┐
    │    Vector Database    │
    │                       │
    │ DOC1 → [0.8, 0.2...]  │
    │ DOC2 → [0.1, 0.9...]  │
    │ DOC3 → [0.7, 0.3...]  │
    └───────────────────────┘
```

A vector database can also store original text, document IDs, source URLs and other metadata associated with embeddings.

## What is Semantic Search?

Semantic search is the process of finding information based on its meaning rather than only matching exact keywords.

### Keyword Search vs Semantic Search

Imagine an e-commerce website. The user searches for “Affordable mobile phone.”

Available products:

| Product | Description |
|---|---|
| Product A | Budget smartphone |
| Product B | Premium mobile phone |
| Product C | Gaming laptop |

**Keyword search:** A basic keyword search might prioritize Product B because it contains the exact words “mobile phone.”

**Semantic search:** Semantic search may prioritize Product A because it recognizes the similarity between:

```text
Affordable ≈ Budget
Mobile Phone ≈ Smartphone
```

This is the main advantage of semantic search.

## Complete semantic search architecture

```text
          STORAGE PROCESS
          Documents / Data
                 │
                 ▼
          Embedding Model
                 │
                 ▼
          Vector Database ◄─────────────┐
                 │                      │
                 │                Query Embedding
                 │                      ▲
                 │               Embedding Model
                 │                      ▲
                 │                User Question
                 ▼
          Similarity Search
                 │
                 ▼
     Most Relevant Documents
```

## What is Cosine Similarity?

Cosine similarity is a common mathematical method used to compare the direction of two vectors. You do not need to learn the mathematical formula right now. Just understand that a higher cosine similarity generally indicates more similar vector representations.

Example search query: “Employee vacation policy”

| Document | Illustrative similarity score |
|---|---:|
| Annual leave policy | 0.97 |
| Employee attendance | 0.75 |
| Payroll information | 0.32 |
| Product inventory | 0.08 |

The application can retrieve the documents with the highest similarity scores. These scores represent vector similarity, not guaranteed probabilities of correctness.

## Popular vector search technologies

| Technology | Description |
|---|---|
| Pinecone | Managed vector database |
| ChromaDB | Open-source vector database |
| Qdrant | Vector database and similarity search engine |
| Weaviate | Vector database |
| FAISS | Vector similarity search library |
| pgvector | PostgreSQL extension for vector search |

You only need to recognize their names and understand their purpose for now.

> **Remember:** An embedding model creates vectors, a vector database stores and searches them, and semantic search finds information based on meaning.

---

# 7. What is AI Hallucination?

**Learning time: 10 minutes**

AI hallucination happens when an AI model generates incorrect, misleading or fabricated information and presents it as if it were true. The response may sound very confident even when it is incorrect.

### Example

Imagine a company named ABC Technologies with an internal employee leave policy.

```text
User: How many annual leaves does ABC Technologies provide?
AI: ABC Technologies provides 25 annual leaves.
```

However, the company's actual policy provides 18 annual leaves. The AI generated an answer without having reliable information about the company's policy. This is an example of hallucination.

## Why does hallucination happen?

| Reason | Explanation |
|---|---|
| Missing information | The model does not have the required knowledge |
| Outdated information | The model's knowledge may not reflect recent changes |
| Unclear prompt | The question does not provide enough context |
| Incorrect context | The model receives misleading information |
| Prediction-based generation | Generating plausible text does not guarantee factual correctness |

## How can we reduce hallucinations?

This is where **RAG (Retrieval-Augmented Generation)** becomes useful.

### Without RAG

```text
       User Question
             │
             ▼
            LLM
             │
             ▼
      Generated Answer
             │
             ▼
   May Contain Wrong Information
```

### With RAG

```text
       User Question
             │
             ▼
     Search Company Documents
             │
             ▼
      Retrieve Leave Policy
             │
             ▼
    Provide Policy to the LLM
             │
             ▼
       Generate Answer
       Based on the Policy
```

The AI can now respond:

> According to the company's leave policy, employees are entitled to 18 annual leaves.

RAG can significantly improve the grounding of AI responses, although it cannot completely eliminate hallucinations.

> **Remember:** A confident AI answer is not necessarily a correct answer.

---

# 8. How All These Concepts Work Together

## Project example: AI Employee Support Chatbot

Imagine your company wants to develop an AI chatbot that allows employees to ask questions about company policies.

The company has multiple documents containing leave policies, attendance rules, salary information, work-from-home guidelines and onboarding documents.

### Step 1: Prepare company data

```text
       Company PDF Documents
                 │
                 ▼
          Extract Text
                 │
                 ▼
          Divide into Chunks
                 │
                 ▼
          Embedding Model
                 │
                 ▼
          Vector Database
```

### Step 2: Employee asks a question

```text
 Employee: "Can I work from home on Friday?"
                       │
                       ▼
               Embedding Model
                       │
                       ▼
                Query Vector
                       │
                       ▼
               Vector Database
                       │
                       ▼
                Semantic Search
                       │
                       ▼
           Retrieve Relevant Policy
```

### Step 3: Generate the answer

```text
┌─────────────────────────────────────┐
│             Final Prompt            │
│                                     │
│ System Instructions:                │
│ You are a company HR assistant.     │
│                                     │
│ Retrieved Context:                  │
│ Employees can work from home on     │
│ Friday with manager approval.       │
│                                     │
│ User Question:                      │
│ Can I work from home on Friday?     │
└─────────────────────────────────────┘
                   │
                   ▼
                  LLM
                   │
                   ▼
┌─────────────────────────────────────┐
│ Yes, you can work from home on      │
│ Friday with your manager's approval.│
└─────────────────────────────────────┘
```

### Where did we use today's concepts?

| Concept | Purpose in the project |
|---|---|
| Generative AI | Generates employee-friendly answers |
| LLM | Processes questions and generates responses |
| Tokens | Units used to process questions and documents |
| Context Window | Holds instructions, documents and questions |
| Prompt Engineering | Defines the chatbot's behavior |
| Embeddings | Converts questions and documents into vectors |
| Vector Database | Stores and searches document vectors |
| Semantic Search | Finds relevant company policies |
| Hallucination Reduction | Grounds answers in actual company documents |

This is also the basic idea behind a **RAG pipeline**, which is your Day 2 topic.

---

# Day 1 – Quick Revision Cheat Sheet

| Concept | Simple Meaning | Real-life Analogy |
|---|---|---|
| AI | Performs tasks requiring intelligence | Smart assistant |
| Generative AI | Creates new content | Content creator |
| LLM | Processes and generates language | Language-processing brain |
| Transformer | Processes relationships and context | Understanding sentence relationships |
| Token | Small unit of text | Building block |
| Context Window | Temporary working information | RAM |
| Prompt | Instruction given to AI | Task requirement |
| Prompt Engineering | Writing effective AI instructions | Writing clear requirements |
| Embedding | Numerical representation of meaning | Coordinates on a map |
| Vector | Collection of numerical values | Location coordinates |
| Vector Database | Stores and searches vectors | Searchable library |
| Semantic Search | Searches based on meaning | Intelligent librarian |
| Hallucination | AI generates incorrect information | Guessing an unknown answer |
| RAG | Retrieves external information before generating an answer | Open-book examination |

# Day 1 – Self-Assessment Questions

Try answering these questions in your own words without looking at the explanations above.

- [ ] 1. What is Artificial Intelligence?
- [ ] 2. What is Generative AI?
- [ ] 3. What is the difference between traditional AI and Generative AI?
- [ ] 4. What is an LLM?
- [ ] 5. How does an LLM generate a response?
- [ ] 6. What is a Transformer?
- [ ] 7. What are tokens?
- [ ] 8. What is a context window?
- [ ] 9. What is the difference between context and persistent memory?
- [ ] 10. What is prompt engineering?
- [ ] 11. What are zero-shot and few-shot prompting?
- [ ] 12. What are text embeddings?
- [ ] 13. Why do we need embeddings?
- [ ] 14. What is a vector database?
- [ ] 15. What is the difference between keyword search and semantic search?
- [ ] 16. What is cosine similarity?
- [ ] 17. What is AI hallucination?
- [ ] 18. How can external documents help reduce hallucinations?
- [ ] 19. What is the difference between an embedding model and an LLM?
- [ ] 20. How can all these technologies be used in a company chatbot?

# What You Don't Need to Learn Today

You can safely skip neural network mathematics, backpropagation, Transformer mathematical architecture, model training implementation, GPU infrastructure, vector similarity formulas and framework installation.

Your objective is **conceptual understanding, not implementation**.

If you can explain the following flow in your own words, you have understood the most important part of Day 1:

```text
User Question
      ↓
Text Embedding
      ↓
Vector Database
      ↓
Semantic Search
      ↓
Relevant Information
      ↓
Prompt + Context
      ↓
LLM
      ↓
AI-Generated Response
```

This foundation will make learning RAG pipelines, AI workflows, AI agents and Hermes Agent considerably easier.
