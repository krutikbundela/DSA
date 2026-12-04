# Day 3 – AI Workflows

**Learning time:** 2 hours  
**Level:** Beginner / Fresher  
**Objective:** Understand what AI workflows are, how they connect AI models with business processes, how common workflow patterns work, and how tools such as n8n can help build them. No coding, installation or advanced mathematics is required.

On Day 1, you learned how LLMs generate responses. On Day 2, you learned how RAG retrieves relevant information before generating an answer. Today, you will learn how to combine AI, RAG, APIs, databases and ordinary business rules into an automated process.

## Learning schedule

| Topic | Time |
|---|---:|
| What is an AI workflow? | 15 min |
| AI workflow vs traditional automation | 15 min |
| AI workflow architecture | 20 min |
| Prompt chaining, routing and parallelization | 20 min |
| n8n AI workflow automation overview | 25 min |
| Human-in-the-loop AI workflows | 15 min |
| Real-world AI workflow examples and revision | 10 min |
| **Total** | **120 min** |

All company names, policies, ticket IDs and example outputs in these notes are fictional. The diagrams are simplified conceptual illustrations. Extra reference material can be revisited after the main two-hour session.

---

# 1. What is an AI workflow?

**Learning time: 15 minutes**

## What is a workflow?

A workflow is a series of connected steps that are performed to complete a task.

For example, imagine that you order food online:

```text
 Customer places order
           ↓
 Restaurant accepts order
           ↓
 Restaurant prepares food
           ↓
 Delivery partner collects food
           ↓
 Food reaches customer
```

Each step has a purpose. Together, they complete the entire process.

A software workflow works in a similar way: it receives some information, performs one or more actions and produces a result.

## What is an AI workflow?

An AI workflow is a process containing one or more AI-powered steps combined with other steps such as reading data, calling APIs, applying rules, updating databases or notifying users.

Instead of asking ChatGPT a question manually every time, a company can connect an AI model to its existing software and automate a repeated task.

### Example: Customer support email

A customer sends the following email:

> My payment was successful, but my order is still showing as pending. Please help.

A company could build this workflow:

```text
       New customer email
                ↓
       AI reads the message
                ↓
       AI classifies the issue
           (Payment)
                ↓
       Fetch order details via API
                ↓
       AI prepares a reply
                ↓
       Support employee reviews reply
                ↓
       Send approved email
```

Here, AI understands the customer's language and drafts a response. The order API supplies actual order information. The workflow controls when each step happens. A human approves the final message.

## Why do companies use AI workflows?

| Benefit | Example |
|---|---|
| Reduce repetitive work | Automatically summarize incoming support tickets. |
| Handle unstructured data | Extract information from emails, documents and messages. |
| Improve speed | Prepare a draft response before a support employee opens a ticket. |
| Connect existing systems | Transfer extracted invoice fields into accounting software. |
| Improve consistency | Follow the same validation and approval process for every request. |

An AI workflow does not need AI in every step. Use ordinary code or automation for tasks that already have clear rules.

## LLM vs RAG vs AI workflow

| Concept | Main purpose |
|---|---|
| LLM | Processes language and generates output. |
| RAG | Retrieves relevant external knowledge and supplies it to an LLM. |
| AI workflow | Coordinates multiple steps to complete a business task. |

```text
       AI WORKFLOW
 ┌──────────────────────────────┐
 │ Receive customer question    │
 │             ↓                │
 │ Retrieve policy using RAG    │
 │             ↓                │
 │ Generate answer using LLM    │
 │             ↓                │
 │ Validate and send response   │
 └──────────────────────────────┘
```

RAG can be a component inside a larger AI workflow; not every AI workflow needs RAG.

**Remember:** An LLM generates content. A workflow organizes the steps that achieve a business goal.

---

# 2. AI workflow vs traditional automation

**Learning time: 15 minutes**

## What is traditional automation?

Traditional automation follows predefined rules. It is useful when the expected inputs and decisions are clear.

### Example: Assign a support ticket based on its category

```text
        New support ticket
                 ↓
      Read selected category
                 ↓
    ┌────────────┼────────────┐
    ▼            ▼            ▼
 Payment       Technical     Account
    ↓            ↓            ↓
 Finance       IT Team       Support
```

If the customer has already selected a category, there is no need for AI to guess which team should receive it.

## What changes when we add AI?

Customers do not always select the correct category. Sometimes they send a free-text message such as:

> I got charged twice after clicking the checkout button again.

A simple keyword rule searching only for `payment` might miss this message. An AI model can interpret the meaning and suggest the Payment category.

```text
          Customer message
                  ↓
      AI classifies its meaning
                  ↓
       Category = Payment
                  ↓
       Ordinary routing rule
                  ↓
            Finance team
```

The category predicted by AI should still be checked against allowed categories. Ambiguous messages can be sent to a human.

## Comparison

| Traditional automation | AI-powered workflow |
|---|---|
| Uses explicit rules and conditions. | Combines rules with model-generated outputs. |
| Good for predictable, structured inputs. | Useful for messy language, documents or images. |
| Usually gives the same output for the same inputs and state. | AI outputs can vary and may be incorrect. |
| Easier to test for exact expected results. | Requires quality checks as well as normal software tests. |
| Example: Send a reminder at 9 AM. | Example: Summarize yesterday's tickets and send a reminder. |

## When should you use AI?

| Task | Recommended approach |
|---|---|
| Calculate invoice tax using a defined formula | Ordinary code |
| Decide whether a message is a complaint | AI, with fallback rules |
| Check if an employee ID exists | Database query |
| Extract fields from an inconsistent document | AI plus validation |
| Send an email after approval | Ordinary email API |
| Draft a friendly explanation of an issue | LLM |

AI is not a replacement for business logic. A good architecture uses AI where interpretation or generation is valuable and predictable code for the rest.

**Remember:** Do not use an LLM for a task that a simple, reliable rule already solves.

---

# 3. AI workflow architecture

**Learning time: 20 minutes**

## Main components

```text
 ┌──────────────────────────────────┐
 │ Trigger: an event starts the run │
 └────────────────┬─────────────────┘
                  ↓
         Input and validation
                  ↓
          Prepare the data
                  ↓
             AI / LLM
                  ↓
        Validate AI output
                  ↓
     ┌────────────┴────────────┐
     ↓                         ↓
 Valid result            Invalid / unclear
     ↓                         ↓
 Apply business rules     Retry or human review
     ↓
 APIs / database / RAG if needed
     ↓
 Approval if required
     ↓
 Execute action and log outcome
```

This is one possible architecture. The exact order depends on the business requirement. For example, an API or RAG step might be needed *before* the LLM call to supply context.

## 3.1 Trigger

A trigger is the event that starts a workflow.

| Trigger | Example |
|---|---|
| Manual | A developer clicks a Run button. |
| Schedule | Generate a daily report each morning. |
| Email event | A new message arrives in the support inbox. |
| Webhook | A ticketing application sends an HTTP request when a ticket is created. |
| Chat or form | A user submits a message or a form. |

A webhook is a way for one system to notify another system about an event, typically through an HTTP request. It avoids continuously checking whether new data exists.

```text
 Ticket created in app
          ↓ HTTP request
 Workflow webhook endpoint
          ↓
 Workflow execution begins
```

## 3.2 Nodes, connections and execution

A node is one step in a workflow. A connection tells the system how steps are linked. An execution is a particular run of the workflow.

```text
 [Email Trigger] → [AI Classifier] → [Switch] → [Create Ticket]
       Node 1           Node 2        Node 3        Node 4
```

Think of nodes as small functions in a software project, where one function's output can become another function's input.

## 3.3 Data preparation and AI processing

The workflow may remove irrelevant text, extract fields or format the input before sending it to an LLM. The AI step can classify, extract, summarize, translate or generate content.

For a support ticket, the model could be instructed to return structured data rather than a long paragraph.

**Illustrative input:**

```text
Ticket: TKT-101
Message: I cannot log in since yesterday.
```

**Illustrative AI output:**

```json
{
  "ticket_id": "TKT-101",
  "category": "Account",
  "suggested_priority": "Normal",
  "summary": "Customer reports being unable to log in since yesterday."
}
```

This JSON is an example of structured output. It is easier for an application to process than a free-form response. No need to write code today; simply understand the format.

The application should validate that the JSON contains the expected fields and allowed values. Valid JSON alone does not prove that the category or summary is correct. The ticket ID should come from the trusted ticketing system, not depend on the AI repeating it correctly.

## 3.4 APIs, tools and databases

An API lets applications exchange information or request actions. A tool is an operation made available to an AI system or workflow, such as searching a database, retrieving a ticket or sending an email.

```text
  Workflow
      ├── LLM API      → classify or generate text
      ├── Order API    → fetch order status
      ├── Database     → store execution details
      ├── RAG          → retrieve relevant policy
      └── Email API    → send an approved message
```

An LLM does not automatically have access to a database or private API. The application must provide that connection, enforce permissions and execute authorized requests.

## 3.5 Conditions, branches, and state

Conditions decide which path is taken. State is the information that the workflow carries between steps, such as the ticket ID, category, retrieved policy, draft and approval status.

```text
       AI category
            ↓
     Is it allowed?
        /       \
      Yes        No
       ↓          ↓
   Route ticket  Human review
```

State may be held during an execution or stored so a paused workflow can resume later. It is different from the LLM's context window: the workflow can retain data outside the model.

## 3.6 Error handling, logging and security

Real workflows need to handle failures, not just successful examples.

| Problem | Possible solution |
|---|---|
| LLM or API temporarily unavailable | Retry a limited number of times with a delay. |
| Invalid AI output | Validate it; request a correction or send to review. |
| Incorrect classification | Allow a human to correct it. |
| Repeated event | Check the event ID to avoid creating duplicate records or sending duplicate emails. |
| Sensitive information | Limit data sent to AI; enforce access permissions. |
| Malicious instructions in an email or document | Treat external content as data, not trusted instructions; restrict available actions. |
| Unexpected result | Record the execution and alert the responsible team. |

A retry means attempting a failed operation again. Idempotency means repeating a request does not create an unintended additional effect, such as a second refund. Logging records what happened so developers can investigate failures, while avoiding unnecessary storage of sensitive information.

**Remember:** A reliable workflow has an input, a defined control flow, validation, outputs and a plan for failures.

---

# 4. Common AI workflow patterns

**Learning time: 20 minutes**

A pattern is a reusable way of arranging steps. The first three patterns are the main ones to learn today. Two more are included for awareness and will help you on Day 4.

## 4.1 Prompt chaining (sequential execution)

Prompt chaining breaks a larger AI task into multiple smaller model calls. The result of one call becomes input for the next.

### Example: Convert a customer complaint into a professional response

```text
 Customer complaint
         ↓
 LLM 1: Extract issue
         ↓
 LLM 2: Draft response using verified facts
         ↓
 LLM 3: Check tone and clarity
         ↓
 Final draft
```

Input: "My parcel has not arrived and nobody is answering my messages."

- First step: Identify a delivery delay and a communication complaint.
- Second step: Draft a response based on the available order data.
- Third step: Check that the draft is polite and does not promise an unverified delivery date.

**When to use:** Tasks that have a clear order and where intermediate results are useful. The trade-off is that multiple model calls may take longer and cost more. A bad early output may also affect later steps.

## 4.2 Routing (conditional execution)

Routing chooses a suitable processing path based on the input.

### Example: IT support chatbot

```text
              User message
                   ↓
             AI classifier
                   ↓
       ┌───────────┼─────────────┐
       ▼           ▼             ▼
   Password      Bug         Other / unclear
       ↓           ↓             ↓
 Reset guide   Bug ticket    Human support
       └───────────┼─────────────┘
                   ↓
             Return result
```

A message saying "I forgot my password" should go to a password reset guide. A message saying "The dashboard crashes" should be routed to technical support.

**When to use:** Inputs fall into known categories requiring different logic, tools or instructions. The system can use an ordinary rule after the AI identifies the category. Always include a fallback path.

## 4.3 Parallelization

Parallelization runs independent operations concurrently and combines their results afterward.

### Example: Review a project description

```text
                 Project description
                          ↓
          ┌───────────────┼──────────────┐
          ▼               ▼              ▼
  Identify frontend  Identify backend  Identify AI/RAG
  requirements       requirements      requirements
          │               │              │
          └───────────────┼──────────────┘
                          ↓
                  Combine findings
                          ↓
                    Project summary
```

The three analyses do not need to wait for one another. They can run at the same time if the execution environment supports it.

**When to use:** Independent subtasks or independent checks. It can reduce waiting time but may increase simultaneous API usage and require a step to reconcile conflicting outputs.

### Sequential vs routing vs parallel

| Pattern | Simple meaning | Example |
|---|---|---|
| Prompt chaining | Do one step, then the next. | Extract → draft → review. |
| Routing | Choose a suitable path. | Billing vs technical support. |
| Parallelization | Do independent steps together. | Analyze different sections of a proposal. |

## 4.4 Evaluator-optimizer (extra concept)

One AI step generates an answer, and another checks it against defined criteria. If it does not pass, the first step revises it.

```text
        Generate draft
              ↓
          Evaluate
         /        \
       Pass       Fail
        ↓           ↓
     Return      Revise draft
                    │
                    └──→ Evaluate again
```

For example, a portfolio description is checked for missing required sections and unsupported claims. Set a maximum number of revisions and escalate if it still fails. An AI evaluator is not proof of factual accuracy; use source checks or human review where needed.

## 4.5 Orchestrator-workers (extra concept)

A coordinator model decides which subtasks are needed for a particular request, assigns them to workers and combines their findings.

```text
           Complex project request
                     ↓
              AI coordinator
             /       |       \
       Worker A   Worker B   Worker C
             \       |       /
                Combined result
```

Unlike a fixed parallel workflow, the coordinator can choose different subtasks depending on the input. This is a more agent-like pattern and a bridge to Day 4.

The pattern names are covered in Anthropic's [Building effective agents](https://www.anthropic.com/research/building-effective-agents) and the [LangGraph workflow guide](https://docs.langchain.com/oss/python/langgraph/workflows-agents). The examples above are original simplified teaching examples.

**Remember:** Start with the simplest pattern that meets the requirement. More AI steps do not automatically mean a better workflow.

---

# 5. n8n AI workflow automation overview

**Learning time: 25 minutes**

## What is n8n?

n8n is a workflow automation platform where you can connect steps visually and integrate applications, APIs and AI models. You can think of it as a visual way to organize tasks that could otherwise be coordinated using custom backend code.

You do not need to install it, create an account or build a real workflow for today's learning.

## Basic concepts in n8n

| Term | Meaning |
|---|---|
| Workflow | The complete connected process. |
| Trigger node | Starts the process after an event. |
| Action node | Performs a task, such as calling an API. |
| Connection | Links steps and controls the flow of data. |
| Execution | A single run of a workflow. |
| Credentials | Secure connection settings for external services. |
| Expression | A way to reference or transform data from previous steps. |

## Example: AI-powered ticket management in n8n

Imagine a company receives many technical support emails. It wants to organize them automatically.

```text
 [Gmail Trigger]
        ↓
 [Edit Fields: prepare message]
        ↓
 [AI classification step] ← [Chat Model]
        ↓
 [Switch: category]
        ├── Payment ──→ [Create finance ticket]
        ├── Technical → [Create IT ticket]
        └── Other ────→ [Request human review]
```

The node names are conceptual examples; exact integrations and labels can vary. An equivalent workflow could use an email provider other than Gmail or a different ticketing system.

### What happens in each node?

| Node | Input | Output / action |
|---|---|---|
| Email trigger | New email event | Subject, message and sender |
| Edit Fields | Email data | Selected text and identifiers |
| AI classifier | Message and category instructions | Proposed category |
| Switch | Validated category | Appropriate workflow branch |
| Ticket action | Ticket details | New ticket or review request |

### Common node types to recognize

| Node / component | Purpose |
|---|---|
| Schedule Trigger | Run at a specified time. |
| Webhook | Receive an HTTP event from another application. |
| HTTP Request | Call an external API. |
| Edit Fields | Select or reshape data. |
| IF / Switch | Choose a path based on conditions. |
| Merge | Combine data from branches. |
| Chat Model | Connect to an LLM provider for AI steps. |
| AI Agent | Let an AI model select among connected tools. |
| Vector Store | Work with vector-based retrieval for RAG. |

Not all workflows need an AI Agent node. A fixed classification or extraction step can be enough. In n8n, model and tool connections may have different roles from ordinary workflow connections.

## Where does RAG fit in n8n?

RAG can be integrated as a knowledge retrieval step before drafting an answer.

```text
        Chat / email trigger
                 ↓
         Retrieve relevant policy
          (embedding + vector search)
                 ↓
      Prompt + policy + user question
                 ↓
                LLM
                 ↓
         Validate / approve answer
                 ↓
            Send response
```

The document ingestion process from Day 2 may be implemented separately, for example when company documents are uploaded or updated. The question-answering workflow retrieves the already indexed information.

## Other technologies to recognize

| Technology | What it does | Style |
|---|---|---|
| n8n | Connects applications, data and AI steps into workflows. | Visual automation, with optional code |
| Make | Builds automations by connecting modules into scenarios. | Visual automation |
| LangChain | Provides programming abstractions for models, tools and AI application components. | Code-first |
| LangGraph | Coordinates stateful AI workflows and agents using connected steps. | Code-first |
| Custom backend | Implements workflow logic directly in application code. | Code-first |

These are not LLMs themselves. They help an application coordinate AI models and other operations. Some of these tools also support agents, which you will study on Day 4.

For current product details, see the official [n8n documentation](https://docs.n8n.io/), [n8n AI guide](https://docs.n8n.io/build/integrate-ai.md), [Make scenario guide](https://help.make.com/whats-a-scenario-and-which-type-should-you-use?v=3) and [LangGraph documentation](https://docs.langchain.com/oss/python/langgraph/workflows-agents).

**Remember:** n8n is a tool that connects workflow steps. The LLM performs AI tasks, and the workflow decides what happens around those tasks.

---

# 6. Human-in-the-loop (HITL) AI workflows

**Learning time: 15 minutes**

## What is human-in-the-loop?

Human-in-the-loop means including a person at an appropriate step in an automated process to review, correct, approve or reject the AI's output or a proposed action.

### Example: Refund request

A customer asks for a refund. The AI can summarize the request and retrieve the relevant company policy. But transferring money is a sensitive business action.

```text
       Customer refund request
                   ↓
       AI summarizes the request
                   ↓
       Fetch order and refund policy
                   ↓
       System checks eligibility
                   ↓
       AI prepares recommendation
                   ↓
       Human reviews exact refund
             /           \
         Approve        Reject
            ↓             ↓
   Authorized refund   No refund;
   API call            escalate if needed
            ↓
      Record outcome
```

The approval should include the actual customer/order, amount, policy and proposed action. The application must still verify permissions and eligibility before executing an approved refund.

## Why is human review important?

From Day 1, you know that LLMs can hallucinate. From Day 2, you know that RAG can reduce this problem but not eliminate it. Human review helps manage remaining risks.

| Situation | Suggested handling |
|---|---|
| Summarizing public information for internal review | Often automatic, with quality checks. |
| Sending a routine internal notification | Automatic if approved business rules allow it. |
| Sending a sensitive client-facing email | Human approval before sending. |
| Refunding money or changing account access | Strong authorization and human review as appropriate. |
| Deleting important production records | Strict permission checks and explicit approval. |
| Ambiguous or unsupported AI answer | Escalate rather than invent an answer. |

A human review step can pause a workflow until a decision is received. If the request is rejected or expires, the sensitive action must not run. A workflow should also record who approved what and when.

## Human-in-the-loop vs AI evaluation

| Human review | Automated AI evaluation |
|---|---|
| A real person checks the result. | A model checks against criteria. |
| Useful for accountability and sensitive decisions. | Useful for fast, repeated quality checks. |
| May take more time. | May miss errors or share the generating model's biases. |

Both can be used together, along with ordinary programmatic validation.

Official reference: [n8n human-in-the-loop for AI tool calls](https://github.com/n8n-io/n8n-docs/blob/main/docs/build/integrate-ai/ai-examples/human-in-the-loop-for-tools.md).

**Remember:** AI can suggest an action, but the application must control who can authorize and execute it.

---

# 7. Real-world AI workflow examples

**Learning time: 10 minutes (including quick revision)**

## Example 1: AI daily progress report generator

A developer records raw work updates. The workflow turns these into a structured report.

```text
 Raw updates from ticket system / notes
                    ↓
       Collect ticket IDs and durations
                    ↓
       AI drafts a formatted report
                    ↓
       Verify facts and time entries
                    ↓
       Developer reviews final draft
                    ↓
              Send report
```

AI handles wording. The ticket system provides trusted facts. The developer confirms that no completed work or time entries were invented.

## Example 2: AI invoice processing

```text
       Invoice PDF arrives
                 ↓
     Extract text / OCR if needed
                 ↓
     AI extracts invoice fields
                 ↓
     Validate amount and vendor
                 ↓
       Human approval if required
                 ↓
       Save to accounting system
```

OCR (optical character recognition) converts text visible in a scanned image into machine-readable text. AI can help identify fields such as invoice number and due date. Ordinary validation checks totals and prevents duplicate invoices.

## Example 3: AI employee support workflow using RAG

Imagine ABC Technologies has a private employee handbook. Its fictional policy says remote work on Friday is allowed with manager approval.

```text
 Employee: "Can I work from home on Friday?"
                       ↓
             Receive user question
                       ↓
             Check employee access
                       ↓
             RAG retrieves handbook section
                       ↓
             LLM generates grounded reply
                       ↓
             Check source and answer
                    /     \
                Valid    Unclear
                  ↓         ↓
             Send reply   HR review
```

Example response: "Yes. According to the employee handbook, Friday remote work is allowed with your manager's approval."

The answer depends on the fictional retrieved policy, not an assumption made by the model. Access controls must also apply to retrieved documents.

## Other business applications

| Use case | AI step | Non-AI step |
|---|---|---|
| Meeting notes | Summarize transcript | Save notes and notify attendees |
| Bug triage | Classify and summarize bug reports | Assign ticket using rules |
| Portfolio generation | Draft a project description | Check facts and publish approved copy |
| E-commerce support | Interpret a customer question | Fetch real order information |
| Document processing | Extract fields | Validate and store data |

---

# 8. Complete portfolio project example (reference)

## Project: AI-powered customer support and knowledge base automation

This example combines everything from Days 1–3. It is for conceptual understanding, not an implementation assignment.

### Business requirement

A company wants to receive support emails, understand customer issues, retrieve internal policies, prepare accurate replies and send them only after a support employee reviews them.

### Architecture

```text
 DOCUMENT INGESTION (separate process)

 Company PDFs → Text extraction → Chunking
                        ↓ (chunks)
                   Embedding model
                        ↓
                   Vector database
                        │
 ───────────────────────┼────────────────────────
 QUESTION / TICKET PROCESSING
                        │
 Customer email         │
        ↓               │
 Trigger + validate     │
        ↓               │
 AI classifier          │
        ↓               │
 Routing                │
        ├─ unclear → Human triage
        ↓
 Fetch order info via API
        ↓
 RAG retrieval ←────────┘
        ↓
 LLM drafts reply using verified context
        ↓
 Validate facts and business rules
        ↓
 Human approval
        ├─ rejected → Edit / escalate (do not send)
        ↓ approved
 Email API sends reply
        ↓
 Record ticket status and execution outcome
```

### Example execution

| Step | Example result |
|---|---|
| Trigger | Customer email received |
| Classification | Payment-related issue |
| API result | Order #1001; payment captured; order pending |
| RAG retrieval | Company instructions for reviewing pending orders |
| Generation | Draft acknowledging the issue and explaining that it needs investigation |
| Validation | No invented refund amount or delivery date |
| Approval | Support employee approves the exact draft |
| Action | Reply sent and ticket recorded as awaiting investigation |

The response should not claim the problem has been solved unless the underlying system confirms it.

### How the three days connect

| Day | Concept | Role in this project |
|---|---|---|
| Day 1 | LLM and prompts | Understand customer text and draft a response. |
| Day 1 | Embeddings and vector database | Represent and search policy documents. |
| Day 2 | RAG | Supply relevant policy information to the LLM. |
| Day 3 | AI workflow | Connect email, AI, RAG, APIs, approval and actions. |

### How to explain this project to your manager

An incoming email triggers the workflow. AI classifies the issue and routing selects the appropriate process. The workflow gets verified order data and uses RAG to retrieve company policies. The LLM drafts a reply based on that context. The application validates the output, requests human approval, sends the approved response and records the result.

---

# 9. AI workflow vs AI agent (preview of Day 4)

A workflow normally follows a control structure designed in advance, even if some steps use AI to choose a branch. An agent has more freedom to decide which actions and tools to use to achieve a goal within its available permissions and limits.

```text
 AI WORKFLOW                    AI AGENT

 Input                          Goal
   ↓                              ↓
 Step A                        Choose action
   ↓                              ↓   ↑
 Step B                        Use tool
   ↓                              ↓   │
 Step C                        Observe result
   ↓                              ├───┘ if more work needed
 Output                           ↓
                               Final result
```

| AI workflow | AI agent |
|---|---|
| Application defines the main steps and permitted paths. | Model can select actions dynamically within its constraints. |
| Good for repeatable processes. | Useful when the necessary steps are not known in advance. |
| Easier to predict and control. | Requires more safeguards and monitoring. |
| Example: Every support email follows classification, review and response. | Example: Investigate an unfamiliar issue by choosing among available search and diagnostic tools. |

Workflows and agents can coexist: a workflow can contain an agent step, and an agent may call a workflow as a tool. Day 4 covers this in more detail.

---

# Day 3 – Quick revision cheat sheet

| Concept | Simple meaning |
|---|---|
| Workflow | Connected steps that complete a task. |
| AI workflow | Workflow with one or more AI-powered operations. |
| Trigger | Event that starts execution. |
| Node | One step in a workflow. |
| Connection | Link between steps. |
| Execution | One run of the workflow. |
| Webhook | HTTP-based event notification between systems. |
| API | Interface for exchanging data or requesting an action. |
| Structured output | Data returned in a predictable format such as JSON. |
| State | Information carried between steps. |
| Prompt chaining | Multiple AI calls in sequence. |
| Routing | Choosing the appropriate branch. |
| Parallelization | Running independent work concurrently. |
| Evaluator-optimizer | Generate, evaluate and revise with limits. |
| Orchestrator-workers | Coordinator dynamically delegates tasks. |
| HITL | A person reviews or approves at a defined step. |
| Retry | Try a failed operation again. |
| Idempotency | Repeated requests avoid unintended duplicate effects. |
| Logging | Recording execution events for troubleshooting. |
| n8n | Visual workflow automation platform. |
| RAG | Retrieves relevant knowledge to ground AI responses. |
| AI agent | AI system that dynamically selects actions toward a goal. |

# Day 3 – Self-assessment questions

Try to answer in your own words without looking at the notes. Use the first ten for a quick revision; the remaining questions can be used later.

- [ ] 1. What is a workflow?
- [ ] 2. What is an AI workflow?
- [ ] 3. What is the difference between traditional automation and AI automation?
- [ ] 4. What is a trigger? Give two examples.
- [ ] 5. What is a node in n8n?
- [ ] 6. What is prompt chaining?
- [ ] 7. What is routing in a workflow?
- [ ] 8. What is parallelization?
- [ ] 9. What is human-in-the-loop, and why is it useful?
- [ ] 10. How can an AI workflow use RAG and an LLM together?
- [ ] 11. What is a webhook?
- [ ] 12. Why is structured output useful?
- [ ] 13. What is the difference between workflow state and an LLM context window?
- [ ] 14. Why do we need API permissions and validation?
- [ ] 15. What should happen if an AI step returns an invalid category?
- [ ] 16. Why should we prevent duplicate actions when retrying?
- [ ] 17. What is the evaluator-optimizer pattern?
- [ ] 18. What is the difference between n8n and an LLM?
- [ ] 19. What is the difference between an AI workflow and an AI agent?
- [ ] 20. How would you design an AI email support workflow from start to finish?

# Optional YouTube / Google search keywords

These are search phrases rather than specific video recommendations. Use them to revisit concepts you find difficult, not as extra mandatory study time.

| Search keyword | Focus |
|---|---|
| What are AI workflows explained for beginners | Basic meaning and examples |
| AI automation vs traditional automation | When to use AI |
| AI workflow architecture triggers nodes APIs explained | Components and data flow |
| AI prompt chaining routing parallelization explained | Three core patterns |
| n8n AI workflow automation beginner overview no code | Visual demonstration of a workflow |
| Human in the loop AI automation explained | Approval and validation |
| n8n RAG chatbot workflow architecture | How Days 2 and 3 connect |
| AI workflows vs AI agents explained | Preparation for Day 4 |

## Recommended reading (optional)

- [Anthropic – Building effective agents](https://www.anthropic.com/research/building-effective-agents): read the workflow-pattern explanations; skip implementation details.
- [n8n – Official documentation](https://docs.n8n.io/): explore the workflow concepts and first-workflow overview.
- [n8n – Integrate AI](https://docs.n8n.io/build/integrate-ai.md): recognize the AI components and examples.
- [n8n – Human-in-the-loop for AI tool calls](https://github.com/n8n-io/n8n-docs/blob/main/docs/build/integrate-ai/ai-examples/human-in-the-loop-for-tools.md): understand approval before sensitive actions.
- [LangGraph – Workflows and agents](https://docs.langchain.com/oss/python/langgraph/workflows-agents): focus on the diagrams and definitions, not the Python code.
- [Make – What is a scenario?](https://help.make.com/whats-a-scenario-and-which-type-should-you-use?v=3): understand another visual automation platform.

# What you do not need to learn today

Skip n8n installation, Docker setup, API credential configuration, coding LangGraph or LangChain, deploying workflows, production queues, advanced monitoring setup and custom node development. Your goal is to understand the architecture and explain it clearly, not build it yet.

# Final understanding

If you can explain the following process in your own words, you understand the main concept of Day 3:

```text
 Trigger / User Input
          ↓
 Validate and prepare data
          ↓
 AI understands the request
          ↓
 Workflow chooses the next step
          ↓
 API / Database / RAG (as needed)
          ↓
 AI generates a result
          ↓
 Validate + Human approval (if needed)
          ↓
 Execute authorized action
          ↓
 Log result / handle errors
```

**Key takeaway:** AI workflows combine the language capabilities of an LLM with the controlled execution of software systems. RAG provides relevant knowledge when needed, and ordinary business rules and human review help ensure actions are appropriate.

**Next topic:** Day 4 – AI Agents & Agentic AI (planning, memory, tool calling, ReAct, multi-agent systems and MCP).
