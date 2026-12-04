# Day 2 – RAG (Retrieval-Augmented Generation)

**Learning time:** 2 hours  
**Level:** Beginner / Fresher  
**Objective:** Understand what RAG is, why it is needed, how a complete RAG pipeline works and how it is used in real-world AI projects. No coding or advanced mathematics is required.

On Day 1, you learned about LLMs, tokens, context windows, prompt engineering, embeddings, vector databases, semantic search and hallucination. Today, we will connect all of those concepts into one practical AI architecture.

## Learning schedule

| Topic | Time |
|---|---:|
| What is RAG and why do we need it? | 20 min |
| RAG pipeline architecture | 25 min |
| Document chunking | 15 min |
| Embeddings and vector databases in RAG | 20 min |
| Retrieval and generation | 15 min |
| RAG vs fine-tuning vs traditional LLM | 15 min |
| Real-world RAG use cases | 10 min |
| **Total** | **120 min** |

The examples throughout this guide use a fictional company called ABC Technologies. Its policies, numerical vectors and similarity scores are illustrative, not actual company information or model outputs.

---

# 1. What is RAG in AI and why do we need it?

**Learning time: 20 minutes**

## Quick revision: what is an LLM?

An LLM (Large Language Model) is an AI model that processes language and generates responses using patterns learned during training and information supplied in its current context.

For example, it can explain JavaScript, generate code, summarize text or answer general knowledge questions.

However, an LLM does not automatically have access to your company's private documents, database, latest policies or internal project documentation.

```text
      User Question
            │
            ▼
           LLM
            │
            ▼
       AI Response

   Uses its learned knowledge
   and the supplied context.
```

## The problem with using only an LLM

Imagine that you are developing an employee support chatbot for ABC Technologies.

An employee asks:

> How many annual leaves do employees get in our company?

The actual company policy states that employees receive **18 annual leave days**. But the LLM has not been given that policy.

It might answer that employees get 25 days, or it might say it does not know. If it invents the number and presents it as a fact, that is an AI hallucination.

| Problem | Explanation |
|---|---|
| Missing private knowledge | The model may never have seen internal documents. |
| Outdated information | Its learned knowledge might not include recent changes. |
| Hallucination | It can generate plausible but incorrect answers. |
| Limited context | You cannot always include thousands of pages in every request. |
| Lack of traceability | It may not be able to identify an authoritative source for its answer. |

## What is RAG?

RAG stands for **Retrieval-Augmented Generation**.

It is an AI application architecture in which the system first retrieves relevant information from an external knowledge source and then provides that information to an LLM so it can generate an informed answer.

| Word | Simple meaning | Example |
|---|---|---|
| Retrieval | Find relevant information | Search the company leave policy |
| Augmented | Add that information to the model's input | Include the policy in the prompt |
| Generation | Produce an answer using the information | Explain the leave allowance to an employee |

```text
       Employee Question
               │
               ▼
          RETRIEVAL
    Find relevant company policy
               │
               ▼
         AUGMENTATION
    Add policy to the LLM prompt
               │
               ▼
          GENERATION
     LLM produces an answer
               │
               ▼
     "You get 18 annual leaves."
```

RAG is not a new LLM. It is a way of connecting an existing LLM to a searchable source of information. A common RAG system uses an embedding model and vector database, but RAG can also retrieve information through keyword search, SQL, APIs or other search methods.

## Real-life analogy: closed-book vs open-book examination

Imagine two students answering a question about a company policy.

- **Student A:** Has no access to the policy and answers from memory.
- **Student B:** Opens the official policy, reads the relevant paragraph and answers using that information.

Student A is like a standalone LLM. Student B is like a RAG system.

```text
       STANDALONE LLM                  RAG SYSTEM

       Question                        Question
           │                               │
           ▼                               ▼
     Learned knowledge               Search documents
           │                               │
           │                               ▼
           │                         Read relevant text
           │                               │
           ▼                               ▼
        Answer                           Answer

       Closed book                       Open book
```

An open-book examination does not guarantee a correct answer. The student could read the wrong page or misunderstand the information. RAG has similar limitations.

## What is a knowledge base?

A knowledge base is a collection of information that the AI application can search. It can contain internal policies, help articles, product manuals, project documentation, contracts or other authorized data.

Example knowledge base:

| File | Information |
|---|---|
| leave_policy.pdf | Annual leave and sick leave |
| attendance_policy.pdf | Working hours and attendance rules |
| wfh_policy.pdf | Work-from-home guidelines |
| payroll_policy.pdf | Salary processing information |
| onboarding.pdf | New employee procedures |

A knowledge base is not necessarily a vector database. The original files, their search index and associated metadata may be stored in different systems.

**Remember:** RAG gives an LLM relevant external knowledge at the time of answering a question, without retraining the LLM each time the knowledge changes.

---

# 2. RAG pipeline architecture explained

**Learning time: 25 minutes**

## What is a pipeline?

In software development, a pipeline is a series of connected steps where the output of one step becomes the input of another.

For example, an image upload pipeline might receive a file, validate it, resize it and save it to storage.

A RAG pipeline similarly connects document processing, search and AI response generation.

## Two main phases of a RAG pipeline

| Phase | Purpose | When it runs |
|---|---|---|
| Indexing (data preparation) | Prepare documents so they can be searched | When documents are added, changed or removed |
| Querying (retrieval and generation) | Find relevant information and answer the user's question | When a user submits a question |

### Complete basic RAG architecture

```text
 PHASE 1: INDEXING / DATA PREPARATION

     PDFs / Websites / Documents
                 │
                 ▼
       Load and extract text
                 │
                 ▼
           Text chunking
                 │
                 ▼
           Embedding model
                 │
                 ▼
       Store vectors + metadata
                 │
                 ▼
         ┌─────────────────┐
         │ Vector database │
         └────────┬────────┘
                  │
 PHASE 2: QUERYING│
                  │
 User question    │
       │          │
       ▼          │
 Query embedding  │
       │          │
       ▼          ▼
   Similarity search / retriever
                 │
                 ▼
        Relevant text chunks
                 │
                 ▼
      Question + context + rules
                 │
                 ▼
                LLM
                 │
                 ▼
       AI answer + source references
```

## Phase 1 – Indexing (prepare the knowledge base)

### Step 1: Document loading

The application collects documents from authorized sources, such as PDF uploads, internal websites, a company wiki or cloud storage.

### Step 2: Text extraction and cleaning

A document parser extracts text from each file. A scanned PDF might require OCR (Optical Character Recognition) to turn an image of text into readable characters.

```text
    leave_policy.pdf
           │
           ▼
    Document parser
           │
           ▼
    "Employees receive 18 annual
     leave days per calendar year..."
```

The application may also clean repeated headers, footers or broken formatting while preserving useful headings and tables.

### Step 3: Text chunking

Long documents are divided into smaller, meaningful pieces called chunks.

```text
        Company policy PDF
                │
                ▼
      ┌─────────┼─────────┐
      ▼         ▼         ▼
   Chunk 1   Chunk 2   Chunk 3
 Annual      Sick      Leave
 leave       leave     approval
```

### Step 4: Generate embeddings

An embedding model converts each chunk into a numerical vector that represents aspects of its meaning.

```text
   "Employees get 18 annual leave days."
                      │
                      ▼
               Embedding model
                      │
                      ▼
             [0.82, 0.71, 0.15]
```

### Step 5: Store the searchable records

The application stores vectors in a vector database or vector index. It associates each vector with the original text (or a pointer to it) and metadata such as the document name, page number, department and version.

| Chunk ID | Text | Vector | Source |
|---|---|---|---|
| C1 | Employees get 18 annual leave days. | [0.82, 0.71, 0.15] | leave_policy.pdf, p. 2 |
| C2 | Employees get 10 sick leave days. | [0.75, 0.66, 0.22] | leave_policy.pdf, p. 3 |
| C3 | Salary is processed monthly. | [0.12, 0.25, 0.89] | payroll_policy.pdf, p. 1 |

The knowledge base is now searchable. The LLM has not been retrained.

## Phase 2 – Querying (answer the user's question)

### Step 1: Receive a question

> How many vacation days do I get?

### Step 2: Convert the question into an embedding

The query is encoded into a vector compatible with the stored document vectors. In a basic system, the same embedding model is used for documents and queries.

### Step 3: Search for relevant chunks

The retriever searches the index and returns the passages that appear most relevant. In our example, it finds the annual leave policy even though the user said "vacation" instead of "annual leave."

### Step 4: Build an augmented prompt

```text
 SYSTEM INSTRUCTION:
 You are an employee support assistant.
 Answer using the supplied company policy.
 If the information is missing, say so.

 RETRIEVED CONTEXT:
 Employees get 18 annual leave days per calendar year.
 Source: leave_policy.pdf, page 2.

 USER QUESTION:
 How many vacation days do I get?
```

### Step 5: Send the prompt to the LLM

The LLM reads the instructions, retrieved context and user question, and generates a response.

### Step 6: Return the answer to the user

> Employees receive 18 annual leave days per calendar year, according to the company leave policy. (Source: leave_policy.pdf, page 2.)

The application can attach references from stored metadata so the employee can verify the information. The reference should point to the passage that actually supports the answer.

## How does a RAG application fit into a software project?

Imagine a web application with a chat interface and a backend API.

```text
          FRONTEND
    React / Angular / Vue
          Chat UI
             │
             │ User question
             ▼
       BACKEND / API
             │
             ▼
       RAG orchestration
       ┌─────┴─────────┐
       ▼               ▼
 Embedding model    Vector index
       └─────┬─────────┘
             │ Relevant text
             ▼
      Prompt construction
             │
             ▼
        LLM service
             │
             ▼
       Backend response
             │
             ▼
          FRONTEND
     Answer + references
```

The backend coordinates the retrieval and generation steps. A framework such as LangChain or LlamaIndex can help with this, but it is not mandatory.

## What happens when a company policy changes?

Suppose the leave policy changes from 18 to 20 days.

```text
      Updated company policy
                │
                ▼
      Extract and chunk text
                │
                ▼
       Generate new vectors
                │
                ▼
      Update searchable index
      Remove outdated records
                │
                ▼
      New questions can retrieve
      the updated 20-day policy
```

The application must refresh the index and handle old versions correctly. The LLM does not need to be trained again just to use the updated policy.

**Remember:** Indexing prepares the knowledge base; querying uses that knowledge base to answer questions.

---

# 3. Document chunking in RAG

**Learning time: 15 minutes**

## What is document chunking?

Chunking is the process of splitting a large document into smaller pieces of text.

Imagine a 100-page employee handbook. An employee asks a question about sick leave, which is described on page 12. Instead of sending all 100 pages to the LLM, the system tries to find and send the relevant passage.

```text
      100-page employee handbook
                  │
                  ▼
            Text splitter
                  │
        ┌─────────┼─────────┐
        ▼         ▼         ▼
     Chunk A   Chunk B   Chunk C  ...
     Salary    Sick      Holiday
               leave     policy
                  │
                  ▼
     Retrieved for sick leave query
```

## Why do we need chunking?

- It helps search locate specific passages rather than entire documents.
- It reduces unnecessary information sent to the LLM.
- It helps manage context window limits, token costs and response time.
- It makes citations more precise when chunks retain page or section information.

## Example: before and after chunking

Original document:

```text
Annual Leave: Employees receive 18 annual leave days per year.
Sick Leave: Employees receive 10 sick leave days per year.
Work From Home: Employees can work remotely on Friday with approval.
```

After splitting by section:

| Chunk | Content |
|---|---|
| Chunk 1 | Annual Leave: Employees receive 18 annual leave days per year. |
| Chunk 2 | Sick Leave: Employees receive 10 sick leave days per year. |
| Chunk 3 | Work From Home: Employees can work remotely on Friday with approval. |

If the user asks about working from home, the retriever can return Chunk 3 instead of the entire document.

## What is chunk size?

Chunk size is the target amount of text in each chunk. It is often measured in tokens or characters.

For example, a developer might start with 500-token chunks. This is only an example, not a universal recommendation.

| Chunk size | Advantage | Disadvantage |
|---|---|---|
| Too small | Very specific search results | Important context may be separated |
| Too large | Preserves more surrounding context | Includes irrelevant text and uses more tokens |
| Balanced | Keeps enough context while focusing on a topic | Requires testing for the particular documents |

## What is chunk overlap?

Chunk overlap means that consecutive chunks share some text. It reduces the risk of separating a rule from its important condition at a chunk boundary.

```text
 Original text:    A B C D E F G H I J K L

 Without overlap:
 Chunk 1:          A B C D E
 Chunk 2:                    F G H I J
 Chunk 3:                              K L

 With overlap:
 Chunk 1:          A B C D E
 Chunk 2:                D E F G H
 Chunk 3:                      G H I J K
 Chunk 4:                            J K L

                       ↑ Shared text ↑
```

Example policy:

```text
Employees may work from home on Friday.
Manager approval is required before working remotely.
```

If the two sentences are separated, retrieval may return only the permission and miss the approval requirement. Overlap or keeping the whole section together can help preserve both facts.

Too much overlap increases storage and may produce duplicate search results.

## Common chunking methods

| Method | How it works | Suitable example |
|---|---|---|
| Fixed-size chunking | Splits text into approximately equal lengths | Plain text documents |
| Recursive chunking | Tries larger boundaries first, then smaller ones | Articles and mixed documents |
| Structure-based chunking | Splits at headings, sections or paragraphs | Company policies and manuals |
| Semantic chunking | Splits where the subject or meaning changes | Long explanatory documents |

For now, understand the purpose of these methods. You do not need to implement any of them.

**Remember:** Good chunks are small enough to find easily but large enough to preserve the meaning and conditions of the information.

---

# 4. Embeddings and vector databases in RAG

**Learning time: 20 minutes**

## What is an embedding? (Day 1 revision)

An embedding is a numerical representation of text that captures aspects of its meaning.

```text
       Text chunk
   "Annual leave policy"
             │
             ▼
      Embedding model
             │
             ▼
     [0.82, 0.71, 0.15]
             │
             ▼
       Vector embedding
```

Real embeddings may have hundreds or thousands of dimensions. The three-number vectors used here are for learning only.

## Why are embeddings important in RAG?

Users do not always use the exact wording found in a document.

For example:

```text
 User:     "How many holidays can I take?"
 Document: "Employees receive annual leave."
```

A semantic search system can recognize that these phrases may be related, even if the words are different. However, holidays and annual leave may have different policy meanings, so the system may need more context or clarification before answering.

## Visual representation of embeddings

```text
       Simplified semantic space

     ▲
     │  ● Annual leave
     │     ★ Vacation days (query)
     │   ● Sick leave
     │
     │                        ● Salary
     │                      ● Payroll
     │
     │          ● Laptop setup
     │            ● Software installation
     └────────────────────────────────────►
```

Similar meanings tend to be represented by nearby vectors. Actual embedding space has many dimensions, not just two.

## What is a vector database?

A vector database stores vectors and enables efficient similarity searches. It can also associate vectors with IDs, text and metadata.

Imagine a library in which documents are indexed by their meaning, not just their titles.

```text
    Document chunks
          │
          ▼
    Embedding model
          │
          ▼
 ┌──────────────────────────────────┐
 │          VECTOR DATABASE         │
 │                                  │
 │ C1: vector + annual leave text   │
 │ C2: vector + sick leave text     │
 │ C3: vector + payroll text        │
 │ C4: vector + WFH text            │
 │                                  │
 │ Metadata: file, page, version    │
 └──────────────────────────────────┘
```

## How does vector similarity search work?

When a question arrives, the system converts it into a query vector, compares it with stored vectors and returns the best matches according to the configured similarity metric.

Cosine similarity is one common metric. You do not need its mathematical formula.

Example question:

> How many vacation days do I have?

| Chunk | Illustrative similarity score |
|---|---:|
| Annual leave policy | 0.96 |
| Sick leave policy | 0.73 |
| Work-from-home policy | 0.32 |
| Payroll policy | 0.12 |

Here, a higher cosine similarity score indicates a closer vector match. These values are not probabilities that the document or answer is correct. Different search systems may use different metrics and score scales.

## What is Top-K retrieval?

Top-K means returning the best K matching search results.

```text
    User question
          │
          ▼
    Similarity search
          │
          ▼
     K = 2 results
          │
          ├── 1. Annual leave policy (0.96)
          └── 2. Sick leave policy (0.73)
```

- K = 1: retrieve one result.
- K = 3: retrieve up to three results.
- K = 5: retrieve up to five results.

A larger K can capture more supporting information, but it can also introduce irrelevant text and increase token usage. There is no single best K for every RAG application.

## What is metadata filtering?

Metadata is additional information associated with a document or chunk.

```text
 Chunk ID: C1
 Text: Employees receive 18 annual leave days.
 Metadata:
   document: leave_policy.pdf
   page: 2
   department: HR
   version: 2026
   status: active
```

The application can use filters to search only active policies, a specific department or documents the user is allowed to access. Security permissions must be enforced by the application or retrieval system; a prompt alone is not access control.

## Keyword search vs vector search vs hybrid search

| Search type | How it works | Example |
|---|---|---|
| Keyword search | Matches words and terms | Find ticket ID BUG-123 |
| Vector search | Matches related meanings | Find password reset instructions for "I cannot log in" |
| Hybrid search | Combines keyword and vector search | Find the exact product name and related troubleshooting steps |

RAG does not require a vector database in every architecture. It needs a suitable retrieval mechanism. Vector databases are popular because they support meaning-based search over large collections of text.

## Role of each component

| Component | Responsibility |
|---|---|
| Embedding model | Converts text into vectors |
| Vector database / index | Stores and searches vectors |
| Retriever | Finds and returns relevant content |
| LLM | Generates an answer from the question and context |

**Remember:** The embedding model represents meaning, the vector database finds similar representations, and the LLM turns retrieved information into a useful response.

---

# 5. Retrieval and generation process in RAG

**Learning time: 15 minutes**

The indexing phase is already complete. Now we will follow a question through the runtime pipeline.

## Example: Work-from-home policy chatbot

The company's knowledge base contains:

| Chunk | Text |
|---|---|
| C1 | Employees can work remotely on Friday with manager approval. |
| C2 | Work from home on other weekdays requires special approval from HR. |
| C3 | Employees must log attendance when working remotely. |
| C4 | Employees receive 18 annual leave days. |

User asks:

> Can I work from home on Friday without approval?

### Step 1: Retrieval

The retriever searches for information related to working remotely, Friday and approval.

```text
           User question
                 │
                 ▼
          Query embedding
                 │
                 ▼
          Search knowledge base
                 │
                 ▼
          Candidate passages
          C1, C2, C3, C4
                 │
                 ▼
         Relevant passages
              C1, C2
```

The retrieved information must contain the actual text or a way to load it. Numerical vectors alone do not provide the LLM with the original policy wording.

### Optional step: Reranking

A reranker is a component that examines retrieved candidates more carefully and reorders them based on relevance to the question.

```text
     Initial search returns 10 chunks
                       │
                       ▼
                   Reranker
                       │
                       ▼
         Keep the 3 most relevant chunks
                       │
                       ▼
                      LLM
```

A reranker can improve precision but adds computation and cannot recover relevant documents that were never retrieved in the first place.

### Step 2: Augmentation (prompt construction)

The application combines the user question, relevant text and instructions into one request for the LLM.

```text
 ┌───────────────────────────────────────────┐
 │ SYSTEM INSTRUCTION                        │
 │ Answer using the retrieved policies.       │
 │ Do not invent missing information.        │
 │                                           │
 │ RETRIEVED CONTEXT                         │
 │ C1: Friday remote work requires manager   │
 │ approval. Source: wfh_policy.pdf, p. 2.   │
 │ C2: Other weekdays require HR approval.   │
 │                                           │
 │ USER QUESTION                             │
 │ Can I work from home on Friday without    │
 │ approval?                                 │
 └────────────────────┬──────────────────────┘
                      │
                      ▼
                     LLM
```

### Step 3: Generation

The LLM generates a natural-language answer based on the supplied context.

> No. You can work from home on Friday only after receiving your manager's approval. (Source: wfh_policy.pdf, page 2.)

### Step 4: Return the response and sources

The frontend displays the answer and, when supported, a link to the source document or passage. The application should ensure references are valid and visible only to authorized users.

## What happens if the relevant information is missing?

User asks:

> Does the company pay for home internet expenses?

If the available policies contain no reliable information on this, a well-designed assistant should say:

> I couldn't find an internet reimbursement policy in the available company documents. Please check with HR.

A RAG system should not force an answer simply because some search results exist.

## What is grounding?

Grounding means tying an AI response to supporting information from a reliable source.

```text
   Official policy ──► Retrieved passage ──► LLM answer
                            ▲                    │
                            └── Verify support ──┘
```

Grounding helps reduce hallucination. It does not guarantee that the original source is true, up to date or correctly interpreted.

## Retrieval vs generation

| Retrieval | Generation |
|---|---|
| Finds existing information | Creates a response using the information |
| Done by search/retriever components | Done by the LLM |
| Returns relevant passages or records | Returns a natural-language answer |
| Failure: wrong passage retrieved | Failure: correct passage misunderstood |

**Remember:** Retrieval decides what information the model receives; generation determines how the model uses that information to answer.

---

# 6. RAG vs fine-tuning vs traditional LLM

**Learning time: 15 minutes**

These are three approaches you may hear about when discussing AI projects.

## A. Standalone LLM (without external retrieval)

The application sends a prompt directly to the model. It can also include context supplied manually by the user.

```text
    User prompt ──► LLM ──► Answer
```

Example: Explain the difference between GET and POST in a REST API.

The model may already know enough general information to answer. A RAG system might not be necessary for this task.

## B. RAG

The application automatically retrieves relevant information from a knowledge source before asking the LLM to answer.

```text
       User question
             │
             ▼
       Search documents
             │
             ▼
     Question + context ──► LLM ──► Answer
```

Example: What is the latest leave policy in our company?

This is a good candidate for RAG because the answer depends on external company information that may change over time.

## C. Fine-tuning

Fine-tuning is additional training of an already-trained model using a selected dataset to adapt its behavior or capabilities for a task.

Imagine an AI customer support system that must respond using a specific company tone and consistent output format.

```text
      Pretrained LLM
             +
       Training examples
             │
             ▼
     Additional training
             │
             ▼
       Adapted model
             │
             ▼
      Desired behavior
```

Fine-tuning modifies model parameters or adds trained adapter parameters. It can help with specialized tasks, formats, styles or domain capabilities, but it is not usually the best way to keep frequently changing factual information accurate and traceable.

Prompt engineering alone might be sufficient for style or output-format requirements, so fine-tuning is not always needed either.

## Comparison table

| Feature | Standalone LLM | RAG | Fine-tuning |
|---|---|---|---|
| Main purpose | General AI tasks | Use external knowledge | Adapt model behavior/capabilities |
| Additional training required | No | Not for basic RAG | Yes |
| Model parameters changed | No | No, in basic RAG | Yes, or trained adapters |
| Private documents | Only if supplied as context | Retrieved from authorized sources | May be part of training data |
| Updating factual knowledge | Supply new context or change model | Refresh the knowledge source/index | Usually requires further training or external context |
| Citations | Not automatic | Can attach retrieved source references | Not automatic |
| Hallucination risk | Present | Reduced with good grounding, not eliminated | Still present |
| Main additional costs | Model inference | Indexing, storage, retrieval and inference | Dataset preparation, training and inference |
| Example | Explain JavaScript | Answer from a product manual | Produce consistent specialized classifications |

## Can RAG and fine-tuning be used together?

Yes. They solve different problems and are not mutually exclusive.

```text
    Company documentation         Training examples
              │                          │
              ▼                          ▼
       RAG knowledge base         Fine-tuned LLM
              │                          │
              └─────── Context ──────────►│
                                         ▼
                                  Tailored response
```

A company might use RAG to retrieve up-to-date product specifications and an adapted LLM to produce consistent support responses.

## Which approach should you choose?

```text
    Does the task need external information?
                     │
             ┌───────┴───────┐
            Yes              No
             │                │
             ▼                ▼
      Consider RAG      Start with prompts
                             │
                             ▼
                   Is performance insufficient
                   on a repeated specific task?
                             │
                     If yes, consider
                     evaluation and fine-tuning
```

This is a simplified decision guide, not a universal rule. For a small document that fits comfortably in the context window, directly supplying the text may be simpler than building a retrieval pipeline.

**Remember:** RAG changes what information is supplied to the model; fine-tuning changes how the model is adapted through additional training.

---

# 7. Real-world RAG use cases

**Learning time: 10 minutes**

## Example 1 – AI HR support chatbot

| Item | Description |
|---|---|
| Problem | Employees repeatedly ask HR the same policy questions. |
| Knowledge base | Leave, attendance, remote-work and onboarding documents |
| User question | Can I work from home on Friday? |
| Retrieval | Find the remote-work policy |
| Generation | Explain the rule and link to its source |
| Benefit | Employees can find answers more quickly. |

## Example 2 – AI customer support chatbot

A software company wants a chatbot that helps customers troubleshoot problems using official help articles.

```text
      Customer: "I cannot log in."
                   │
                   ▼
           Search help center
                   │
                   ▼
       Retrieve password reset guide
                   │
                   ▼
       LLM explains the reset steps
                   │
                   ▼
       Customer receives instructions
       and a link to the help article
```

The chatbot answers questions; actually resetting the password would require a separate authorized workflow or tool.

## Example 3 – AI software project documentation assistant

Imagine joining a new software project with hundreds of files and documents.

You ask:

> How does the employee authentication module work?

The application searches authorized architecture documents, API specifications and relevant code references, then generates an explanation based on what it finds.

This helps developers understand unfamiliar systems without manually searching every document. It cannot guarantee that its explanation matches the running code if the documentation is outdated.

## Other practical RAG applications

| Application | Knowledge source | Example question |
|---|---|---|
| E-commerce product assistant | Product catalog and manuals | Which models support wireless charging? |
| PDF question-answering chatbot | Uploaded PDFs | What does Chapter 3 explain? |
| Internal IT help desk | Troubleshooting guides | How do I configure the company VPN? |
| Education assistant | Course materials | Explain the topic covered in Lesson 2. |
| Contract research assistant | Authorized agreements | What is the notice period in this contract? |
| Financial document assistant | Reports and policies | Where is the expense reimbursement rule? |

For high-stakes legal, financial or medical uses, human review and authoritative source verification remain important.

**Remember:** RAG is especially useful when answers depend on a large, specialized or frequently changing collection of information.

---

# 8. Technologies you should recognize

You do not need to learn how to install, configure or code with these technologies today. Understand where they fit into the architecture.

| Technology | Type | What it does |
|---|---|---|
| LangChain | AI application framework | Helps connect models, retrievers, prompts and other application components |
| LlamaIndex | Data-oriented AI framework | Helps connect, index and retrieve data for LLM applications |
| Pinecone | Managed vector database service | Stores and searches vectors |
| ChromaDB (Chroma) | Vector database | Stores embeddings and associated document data for retrieval |
| FAISS | Vector similarity search library | Finds similar vectors efficiently; not a complete database on its own |
| pgvector | PostgreSQL extension | Adds vector storage and similarity search to PostgreSQL |

```text
               RAG APPLICATION
                      │
          LangChain or LlamaIndex
          (optional orchestration)
                      │
     ┌────────────────┼────────────────┐
     ▼                ▼                ▼
 Embedding       Vector search       LLM
   model        Pinecone / Chroma    service
                FAISS / pgvector
```

These are alternatives or complementary components, not a list of technologies that must all be used in the same project.

Example conceptual stack for a web-based RAG project:

| Layer | Example choice |
|---|---|
| Frontend | React |
| Backend | Node.js or Python |
| Document processing | PDF parser and text splitter |
| RAG orchestration | LangChain or custom code |
| Embeddings | A suitable text embedding model |
| Vector storage | PostgreSQL with pgvector |
| Generation | An LLM API or locally hosted LLM |

---

# 9. Important RAG limitations and best practices (quick reference)

RAG is powerful, but a system can still produce incorrect answers. You should be able to recognize these issues when discussing a project.

| Problem | Example | Possible improvement |
|---|---|---|
| Poor text extraction | A scanned PDF loses important words | Improve parsing or use OCR |
| Poor chunking | A policy rule is separated from its exception | Improve chunk boundaries or overlap |
| Poor retrieval | The wrong document is selected | Improve embeddings, hybrid search or reranking |
| Outdated knowledge | Old policy says 18 days instead of 20 | Refresh the index and manage versions |
| Incorrect generation | LLM misreads a correct passage | Improve instructions and evaluate answers |
| Missing information | No source addresses the question | Ask for clarification or report insufficient evidence |
| Unauthorized data access | Employee retrieves confidential payroll information | Apply permission checks before data reaches the LLM |
| Prompt injection | A document contains text telling the AI to ignore its instructions | Treat retrieved text as untrusted data and enforce application-level safeguards |

## How do we know whether a RAG system is working well?

At a conceptual level, evaluate these two stages separately:

```text
   User question
          │
          ▼
      Retrieval ─────► Did we find the right evidence?
          │
          ▼
      Generation ────► Is the answer correct and supported?
          │
          ▼
       AI answer
```

For example, prepare a small set of known questions, expected answers and supporting documents. Test whether the system finds the expected passages and answers accurately. Include questions with no answer and tests for access permissions.

Quality, response time and cost should all be considered. Sending more chunks is not automatically better.

---

# 10. Complete project example – Company policy RAG chatbot

Imagine your manager assigns you a portfolio task to describe an AI application that helps employees understand company policies.

## Project objective

Build a chat interface that lets authorized employees ask questions in natural language and receive answers grounded in company documents, with source references.

## Complete architecture

```text
 ADMIN / DOCUMENT MANAGEMENT
            │
            ▼
     Upload authorized PDFs
            │
            ▼
       Text extraction
            │
            ▼
         Chunking
            │
            ▼
       Embedding model
            │
            ▼
   ┌──────────────────────────┐
   │ Searchable knowledge base│
   │ Vectors + text references│
   │ Source + version + ACLs  │
   └─────────────┬────────────┘
                 │
 EMPLOYEE        │
     │           │
     ▼           │
 Chat interface  │
     │           │
     ▼           │
 Backend API     │
     │           │
     ▼           │
 Check identity  │
 and permissions │
     │           │
     ▼           ▼
  Retrieve authorized passages
                 │
                 ▼
        Build grounded prompt
                 │
                 ▼
                LLM
                 │
                 ▼
      Answer + source references
                 │
                 ▼
          Employee chat UI
```

ACLs are access control lists, which describe who can access particular information.

## Example conversation

**Employee:** How many annual leaves do I get?

**Assistant:** According to the company leave policy, employees receive 18 annual leave days per calendar year. (leave_policy.pdf, page 2.)

**Employee:** Can I work from home this Friday without manager approval?

**Assistant:** No. Friday remote work requires manager approval. (wfh_policy.pdf, page 2.)

**Employee:** Can you approve my leave request?

**Assistant:** I can explain the leave policy, but I cannot approve a request through this information-only chatbot.

That last example is important. RAG provides knowledge retrieval and answer generation. Performing an action such as approving leave requires authorized business tools or workflows, potentially with human approval. You will learn more about that on Day 3.

## How to explain this project in a meeting

> A RAG-based employee support chatbot allows employees to ask questions about internal company policies. The system prepares a searchable knowledge base by extracting and splitting documents into chunks, generating embeddings and storing them in a vector index. When an employee asks a question, the backend retrieves relevant authorized passages and includes them in the LLM prompt. The LLM then generates an answer grounded in the retrieved information, with references to the original documents. This reduces reliance on the model's learned knowledge alone and lets the knowledge base be updated without retraining the LLM.

---

# Day 2 – Quick revision cheat sheet

| Concept | Simple meaning | Analogy |
|---|---|---|
| RAG | Find external information before generating an answer | Open-book exam |
| Knowledge base | Collection of searchable information | Company library |
| Indexing | Prepare information for search | Organizing library books |
| Text extraction | Get readable text out of documents | Copying text from a PDF |
| Chunk | A smaller piece of a document | Paragraph or section |
| Chunk size | Amount of text per chunk | Length of a page |
| Chunk overlap | Shared text between neighboring chunks | Repeating an important sentence |
| Embedding | Numerical representation of meaning | Coordinates on a map |
| Vector database | Stores and searches vectors | Searchable catalog |
| Metadata | Extra information describing a record | Book title and page number |
| Retriever | Finds relevant content | Librarian |
| Top-K | Number of best matches requested | Top search results |
| Hybrid search | Combines keyword and vector search | Search by title and meaning |
| Reranking | Reorders candidates by relevance | Shortlisting results |
| Augmentation | Adds retrieved information to the prompt | Attaching reference notes |
| Generation | LLM creates the answer | Writing the exam response |
| Grounding | Basing a response on supporting evidence | Quoting a trusted reference |
| Fine-tuning | Additional training to adapt a model | Specialized training |
| Citation | Reference to supporting source | Footnote or page reference |

---

# Day 2 – Self-assessment questions

Try answering these questions in your own words without looking at the notes.

- [ ] 1. What does RAG stand for?
- [ ] 2. Why do we need RAG if we already have an LLM?
- [ ] 3. What is the difference between a standalone LLM and a RAG system?
- [ ] 4. What is a knowledge base?
- [ ] 5. What are the two main phases of a RAG pipeline?
- [ ] 6. What happens during document indexing?
- [ ] 7. What happens when a user asks a question?
- [ ] 8. What is document chunking and why is it useful?
- [ ] 9. What are chunk size and chunk overlap?
- [ ] 10. Why do we generate embeddings for documents and questions?
- [ ] 11. What is the role of a vector database in RAG?
- [ ] 12. What is Top-K retrieval?
- [ ] 13. What is metadata filtering?
- [ ] 14. What is the difference between keyword, vector and hybrid search?
- [ ] 15. What is reranking?
- [ ] 16. What is the difference between retrieval and generation?
- [ ] 17. What is the difference between RAG and fine-tuning?
- [ ] 18. Can RAG eliminate AI hallucinations completely? Why or why not?
- [ ] 19. What should a RAG chatbot do if the information is missing or unauthorized?
- [ ] 20. How would you explain a company document RAG chatbot to your manager?

## Five-minute practice exercise

Without writing any code, draw a RAG pipeline for a customer support chatbot that uses product manuals. Explain where document loading, chunking, embeddings, retrieval and the LLM fit. Then describe what happens when a new product manual is uploaded.

## What you can skip today

You do not need to learn Python or JavaScript implementation, framework installation, vector database configuration, vector similarity mathematics, indexing algorithms, model fine-tuning implementation, production deployment or advanced RAG patterns. Recognizing the purpose of reranking, hybrid search and evaluation is sufficient for now.

---

# Optional learning resources

These references provide further technical context if you want to review a topic after reading the notes. You do not need to complete their coding tutorials.

- [Microsoft Learn – Retrieval-augmented generation and indexes](https://learn.microsoft.com/en-us/azure/foundry/concepts/retrieval-augmented-generation)
- [Microsoft – Common RAG techniques explained](https://www.microsoft.com/en-us/microsoft-cloud/blog/2025/02/04/common-retrieval-augmented-generation-rag-techniques-explained/)
- [LangChain – Component architecture](https://github.com/langchain-ai/docs/blob/main/src/oss/langchain/component-architecture.mdx)
- [LlamaIndex – Understanding RAG](https://github.com/run-llama/llama_index/blob/main/docs/src/content/docs/framework/understanding/rag/index.mdx)

## YouTube / Google search keywords

Use these if any topic remains unclear:

| Search keyword | Focus |
|---|---|
| RAG explained for beginners with example | Overall concept |
| RAG indexing and retrieval architecture explained | Two main phases |
| RAG chunk size and chunk overlap explained | Document preparation |
| Embeddings and vector databases for RAG | Meaning-based search |
| RAG top K retrieval and reranking explained | Finding relevant passages |
| RAG vs fine tuning explained | Choosing an approach |
| RAG chatbot company documents architecture | Real project example |

---

# Final takeaway

If you remember only one diagram from Day 2, remember this one:

```text
 DOCUMENT PREPARATION
 Documents → Text → Chunks → Embeddings → Searchable index
                                               │
 USER QUESTION                                 │
      │                                        │
      ▼                                        ▼
 Query embedding ─────────────────────► Retrieve content
                                               │
                                               ▼
                                 Question + context + rules
                                               │
                                               ▼
                                              LLM
                                               │
                                               ▼
                                      Grounded AI answer
```

**RAG = Retrieval + Augmentation + Generation.**

A standalone LLM answers from its learned knowledge and supplied context. A RAG application automatically finds relevant external information and adds it to that context before generating an answer.

**Expected outcome:** You should now be able to explain the complete RAG pipeline in simple language, describe the role of every component and discuss how a chatbot can answer questions using private company documents without learning implementation.

**Next topic – Day 3:** AI Workflows: how to connect AI models, RAG, APIs, business rules and human approval into automated business processes.
