# Day 5 – Hermes Agent & Complete AI Concepts Revision

**Learning time:** 2 hours  
**Level:** Beginner / Fresher  
**Objective:** Understand what Hermes Agent is, how it uses an LLM, tools, memory and reusable skills, and how it can be combined with RAG and workflows in a real software project.

> **Scope:** This lesson assumes that HERMES refers to the open-source Hermes Agent project by Nous Research. Confirm the exact product or internal framework with your manager when you receive the project description. The Hermes-specific explanations are based on the official documentation. All company examples, tool names used in fictional projects and outputs are illustrative; diagrams are simplified. You do not need to install anything or write code today.

## Learning schedule

| Topic / YouTube or Google search keyword | Time |
|---|---:|
| What is Hermes Agent by Nous Research? | 20 min |
| Hermes Agent architecture and how it works | 20 min |
| Hermes Agent memory system and skills | 15 min |
| Hermes Agent tool calling and MCP integration | 15 min |
| Hermes Agent autonomous workflows and use cases | 15 min |
| What is Agentic RAG? | 15 min |
| Revision of all previous concepts | 20 min |
| **Total** | **120 min** |

Read sections 1–7 within this schedule. The additional portfolio project, reference tables and assessment questions can be used for optional revision.

---

# 1. What is Hermes Agent by Nous Research?

**Learning time: 20 minutes**

## What is Hermes Agent?

Hermes Agent is an open-source AI agent application built by Nous Research. It combines a language model with tools and stored information so that it can work on tasks that involve more than just answering a question. [1][2]

On Day 4, you learned that an AI agent can choose actions, call tools and use the results to decide what to do next. Hermes is a concrete example of such a system.

Think of Hermes as a software assistant that can, when configured and authorized:

- Search or read information needed to solve a problem.
- Interact with files and connected services.
- Carry useful information into future sessions.
- Reuse instructions learned from earlier work.
- Run scheduled tasks while its supporting services are running.

## Real-life analogy: A new employee

Imagine hiring an assistant on Monday. You provide a company handbook, access to some applications, and instructions for preparing weekly reports.

On the first day, the assistant needs guidance. After completing a few tasks, they have notes about your preferred report format and a checklist for retrieving the required data. Next week, they can consult those notes rather than asking you to explain everything again.

Hermes follows a comparable software pattern. The analogy does not mean it has human understanding or becomes reliably better on every task.

```text
                Your request / goal
                         |
                         v
                 +---------------+
                 | Hermes Agent  |
                 +---------------+
                         |
       +---------+-------+--------+---------+
       v         v                v         v
      LLM      Tools            Memory    Skills
   generates   performs         stores    reusable
   decisions   actions          facts     procedures
       |         |                |         |
       +---------+-------+--------+---------+
                         |
                         v
              Result / completed task
```

## Hermes Agent vs Hermes language models

This distinction is important when you search online. Nous Research also has a Hermes model family. The model and the agent application are not the same thing.

| Term | Simple meaning |
|---|---|
| LLM | A trained model that processes and generates language |
| Hermes model family | Language models associated with Nous Research |
| Hermes Agent | Software that coordinates a model, context, tools and actions |
| Agent framework/runtime | The surrounding software that manages the agent loop |

Hermes Agent can work with supported model providers; it is not necessarily restricted to one Hermes-branded model. [1][6]

## Is Hermes Agent just a chatbot?

A basic chatbot might explain how to prepare a weekly report. A configured agent could retrieve the report data, organize it, draft the report and save it for review. Some modern chatbots also have agent features, so the distinction depends on the actual capabilities, not merely the interface.

| Basic chatbot without tools | Configured Hermes Agent |
|---|---|
| Answers a question | Can work toward a goal |
| Uses available prompt/context | Can gather new information with tools |
| May have only session context | Can use stored memories and procedures |
| Usually responds to a message | Can also support scheduled work |
| Explains an action | Can perform permitted actions |

**Remember:** Hermes Agent is a particular agent system, not another name for RAG, an LLM or every AI agent.

---

# 2. Hermes Agent architecture and how it works

**Learning time: 20 minutes**

## Main components

| Component | Purpose | Real-life analogy |
|---|---|---|
| User interface | Receives requests and returns responses | Reception desk |
| LLM | Interprets instructions and proposes responses/actions | Language and decision engine |
| Agent loop | Coordinates repeated model and tool calls | Task coordinator |
| Tools | Provide access to functions and services | Toolbox |
| Memory | Provides previously stored facts and preferences | Notebook |
| Skills | Supply reusable task instructions | Standard operating procedure |
| Session context | Holds current task messages and results | Working desk |
| Gateway / scheduler | Connects configured channels and manages recurring work | Communication and calendar system |
| Permissions and approvals | Restrict what actions can be performed | Access control and supervisor |

The following is a conceptual map, not a literal source-code or deployment diagram. Hermes has an orchestration engine that coordinates model calls and tool results, with supporting modules to build context. [3][4]

```text
           User / Messaging channel / Scheduled trigger
                               |
                               v
                    Interface or gateway
                               |
                               v
                  +------------------------+
                  |   Hermes agent loop    |
                  |                        |
                  |   Assemble context     |<--- Instructions
                  |          |             |<--- Saved memory
                  |          v             |<--- Relevant skills
                  |        LLM             |
                  |          |             |
                  |    Tool needed?        |
                  +-----+------------+-----+
                        | Yes        | No
                        v            v
              Permissions /       Final answer
               approval check
                        |
                        v
               Tool execution
                        |
                        v
                 Tool result
                        |
                        +----> Back to agent loop
```

## Example: Prepare a project status report

User request:

> Review the current project tickets and prepare a status report with completed tasks, ongoing tasks and blockers.

Imagine an organization has connected a read-only ticket API and a file-writing tool.

| Step | What happens |
|---|---|
| 1. Receive goal | The user requests a report. |
| 2. Build context | The agent receives available project instructions, preferences and tool descriptions. |
| 3. Decide action | The model requests the project ticket list. |
| 4. Execute tool | Application code checks access and retrieves authorized ticket data. |
| 5. Observe | The returned tickets show statuses and blockers. |
| 6. Continue | The model requests more details if needed. |
| 7. Produce result | The report is generated, or saved if permitted. |
| 8. Finish | The user receives the report or a clear explanation of any missing data. |

```text
Goal: Prepare status report
             |
             v
      Fetch ticket list
             |
             v
       Read tool results
             |
             v
     Enough information?
       /            \
     No              Yes
      |               |
 Fetch details     Draft report
      |               |
      +--> Check      v
                   Validate facts
                       |
                       v
                   Return draft
```

## What is the agent loop?

It is the repeating cycle of asking the model what to do next, executing an allowed action, and returning the outcome to the model. A practical loop also needs a stopping rule: task completion, an error that cannot be resolved, an approval requirement, or a maximum budget or number of steps.

The LLM does not directly connect to every database by itself. The surrounding application is responsible for actual execution and permission checks.

**Remember:** An LLM proposes text or actions; the agent runtime coordinates the work and tools do the actual operations.

---

# 3. Hermes Agent memory system and skills

**Learning time: 15 minutes**

## Why does an agent need memory?

On Day 1, you learned that the context window is limited. If a fact is no longer in the current context, the model may not know it. An application can store useful information separately and supply it in a later session.

Hermes includes a bounded, curated memory system. Two important built-in files are `MEMORY.md` for environmental facts and lessons and `USER.md` for user-related preferences. A separate session-search capability can help locate previous discussions when necessary. [5][7]

### Example

Session 1:

> User: Our project uses TypeScript, and I prefer reports to include a blockers section.

If those facts are actually saved, future sessions can use them without the user repeating the same instructions. Saving is an operation, not simply the model saying that it will remember.

```text
Session 1                                 Session 2
    |                                         |
New useful fact                         New request
    |                                         |
    v                                         v
Memory write ---> Persistent storage ---> Context for LLM
                  (saved notes)                |
                                               v
                                    Relevant response
```

Memory is not unlimited, can contain mistakes, and may require review or correction. In Hermes, the built-in file memory is loaded as a snapshot at a session boundary; new saved entries should not be assumed to appear instantly in every already-running session. [5]

## What is a skill?

A skill is a reusable set of instructions describing how to carry out a task. Think of it as a recipe for the agent, which can be loaded when needed. Hermes supports skills that users can author or install, and skills the agent can create or revise. [8]

Example of a fictional `weekly-status-report` skill:

```text
Purpose: Prepare a weekly project report.

Procedure:
1. Retrieve tickets for the requested project and date range.
2. Group tickets by completed, in progress and blocked.
3. Check that ticket IDs and statuses match the source.
4. Draft a short summary and update sections.
5. Return the report to the user for approval.
```

This is an illustration of skill content, not an installation-ready Hermes skill file.

## Memory vs skills vs tools

| Concept | What it provides | Example |
|---|---|---|
| Memory | Facts and preferences | The team uses TypeScript |
| Skill | Instructions for a repeatable process | How to prepare a project report |
| Tool | An executable capability | Fetch tickets from a tracker API |
| RAG knowledge base | Searchable source information | Project specifications and company policies |
| Session context | Current request and relevant working details | This week's project and fetched ticket list |

A skill can tell the agent to use a tool, but it does not automatically grant access to that tool. A stored preference also cannot override application permissions.

## What does self-improving mean here?

The agent may record lessons or save a successful procedure for later reuse. That is an improvement in the information supplied to future tasks, not an automatic update to the underlying language model's trained weights.

```text
       Perform task
             |
             v
       Receive feedback
             |
             v
       Identify useful lesson
             |
             v
       Save or revise memory / skill
             |
             v
       Review if required
             |
             v
       Reuse on a later task
```

For example, a user corrects the way an agent calculates the reporting date. A revised reporting skill can tell the agent to verify the requested date before fetching tickets. This may prevent a repeat mistake, but the agent can still fail for other reasons.

**Remember:** Memory tells the agent *what* it should remember; skills tell it *how* to perform a repeatable task; tools allow it to act.

---

# 4. Hermes Agent tool calling and MCP integration

**Learning time: 15 minutes**

## What is a tool?

A tool is a capability that the agent runtime makes available to the model. Hermes includes tools for various operations, including information lookup, file work and task coordination. The exact available capabilities depend on configuration. [2][9]

Imagine a support agent needs to check an order status. The LLM itself does not have live order information, so the application provides an order lookup tool.

```text
User: Where is order ORD-101?
                   |
                   v
                  LLM
                   |
          Requests a tool call
                   |
                   v
         Application / permissions
                   |
                   v
               Order API
                   |
             Returns status
                   |
                   v
            LLM writes answer
```

Illustrative structured request (not a built-in Hermes tool):

```json
{
  "tool": "get_order_status",
  "arguments": { "order_id": "ORD-101" }
}
```

Illustrative response:

```json
{
  "order_id": "ORD-101",
  "status": "shipped",
  "estimated_delivery": "Friday"
}
```

The tool response is evidence for the final answer. If the tool returns an error, the agent should not pretend the order was found.

## What is MCP?

Model Context Protocol (MCP) is a standard that allows AI applications to communicate with external servers that expose capabilities. Hermes supports connections to MCP servers. [10]

Think of a universal connector: a compatible MCP client can discover the tools exposed by a server and request their execution. The server might use a conventional API or database internally.

```text
                    Hermes Agent (host)
                            |
                       MCP client
                            |
                     MCP protocol
                            |
                       MCP server
                            |
                 External API / database
                            |
                       Tool results
```

| Term | Role |
|---|---|
| API | Interface for communicating with a service |
| Tool calling | Model requests a named function with arguments |
| MCP | Standard interface for connecting AI applications to external capabilities |
| RAG | Retrieves relevant knowledge to ground an answer |
| Agent | Decides when and how to use available capabilities |

MCP is not required for every tool; an application can integrate a REST API directly. MCP also does not automatically supply credentials, permissions or access to every system.

## Security concept: Read vs write tools

| Read operation | Write operation |
|---|---|
| View ticket status | Update a ticket |
| Retrieve a company document | Delete a document |
| Check email history | Send a new email |
| Check order details | Issue a refund |

Even read access must be authorized. Write operations can have business consequences and should have appropriate validation and approval. Hermes documents safety controls, but the organization still needs to configure and enforce them. [11]

**Remember:** Tool calling chooses a capability; MCP is one way to connect external capabilities; the application and service enforce access.

---

# 5. Hermes Agent autonomous workflows and use cases

**Learning time: 15 minutes**

## What is an autonomous workflow?

An autonomous agent can make some decisions without a user giving it each step. However, it is only autonomous within the available tools, instructions, permissions and runtime environment.

Hermes supports recurring tasks through a scheduler and also supports delegating work to child agents. These capabilities require the appropriate environment, configuration and access. [1][2]

### Example: Daily project report

```text
            Scheduled trigger (9 AM)
                       |
                       v
               Start agent task
                       |
                       v
            Load reporting procedure
                       |
                       v
              Fetch project tickets
                       |
                       v
             Analyze changes / blockers
                       |
                       v
              Generate report draft
                       |
                       v
            Review or authorized delivery
```

A scheduled trigger does not mean the agent magically runs after its host or scheduler is stopped. A production team needs to monitor executions, failures and delivery.

## AI workflow vs agent-based workflow

| Fixed workflow | Agent-based workflow |
|---|---|
| Developer defines the sequence | Agent can choose some steps dynamically |
| Easier to predict and test | Handles more varied requests |
| Example: Send an invoice reminder every Monday | Example: Investigate why an invoice is unpaid |
| Typically less variable cost | May make multiple model and tool calls |

A hybrid design is often useful: fixed steps control business rules while an agent handles uncertain tasks such as interpreting a customer message.

## Real-world use cases

| Use case | What an agent could do if configured |
|---|---|
| Software development assistant | Read code, inspect issues, draft changes for review |
| Project management assistant | Summarize work, blockers and upcoming tasks |
| Research assistant | Gather evidence from selected sources and write a summary |
| Employee support | Search company policies and answer questions |
| Customer support | Identify an issue, check account details and draft a reply |
| Reporting automation | Prepare recurring reports and report failed executions |

### When not to use an agent

If you only need to calculate a fixed total, apply a simple filter or perform a predictable database update, ordinary code or a conventional workflow may be better. An agent adds variability, model cost, potential errors and operational complexity.

### Practical production safeguards

- Give the agent only the permissions required for the task.
- Require review before sensitive or irreversible changes.
- Validate inputs and tool outputs; retrieved content can contain misleading instructions (prompt injection).
- Set time, cost and step limits and log what actually happened.
- Treat credentials as secrets, not ordinary memory or prompt content.
- Report incomplete work instead of claiming success without evidence.

**Remember:** Autonomy is controlled flexibility, not unlimited authority.

---

# 6. What is Agentic RAG?

**Learning time: 15 minutes**

## First, recall standard RAG from Day 2

RAG (Retrieval-Augmented Generation) retrieves relevant external information and supplies it to an LLM to help generate an answer.

```text
User question
      |
      v
Embed query / search knowledge base
      |
      v
Retrieve relevant documents or chunks
      |
      v
Question + retrieved context + LLM
      |
      v
Answer with supporting information
```

In a simple RAG pipeline, the developer decides when retrieval happens and which source to search. That works well for many straightforward questions.

## What is Agentic RAG?

Agentic RAG allows an agent to control aspects of retrieval, such as selecting sources, refining search queries, breaking a question into smaller parts and searching again when information is missing. [12]

Imagine a user asks:

> Can I work from home on Friday, and do I need special approval during my probation period?

The answer may require two separate policies. A basic pipeline might return only the work-from-home document. An agent can recognize the missing probation information and search again.

```text
       User question
             |
             v
       AI agent / LLM
             |
             v
       Select search tool / query
             |
             v
       Retrieve documents
             |
             v
       Enough reliable evidence?
           /           \
         No             Yes
          |              |
    Refine query      Generate answer
    or select         with sources
    another source        |
          |               v
          +---> Repeat   Return result
              (within limits)
```

### Step-by-step example (fictional data)

| Step | Agent action or result |
|---|---|
| 1 | Search work-from-home policy. |
| 2 | Find that employees may work remotely with manager approval. |
| 3 | Notice the policy does not explain probation rules. |
| 4 | Search probation policy. |
| 5 | Find that probationary employees also need HR approval. |
| 6 | Combine both sources, checking whether they apply to the employee. |
| 7 | Explain both approvals and provide source references. |

Possible final answer:

> According to the work-from-home policy and probation guidelines, you can request remote work on Friday. During probation, both manager and HR approval are required.

If no probation policy can be found, a grounded response should say that this part could not be verified.

## Standard RAG vs Agentic RAG

| Standard RAG (simple form) | Agentic RAG |
|---|---|
| Predetermined retrieval sequence | Model can select or repeat retrieval |
| Usually fewer calls | May use several calls |
| Useful for straightforward document questions | Useful for multi-source or complex questions |
| Often easier to control and test | More flexible but harder to evaluate |
| Can retrieve via vector or keyword search | Can also use those same search methods |

Agentic RAG does not replace embeddings or vector databases. It changes how retrieval is coordinated. It also does not guarantee correct answers; poor retrieval, bad sources and incorrect interpretation remain possible.

## Can Hermes Agent be used with RAG?

Yes, conceptually: a developer could connect a document-search service as an available tool. The knowledge service could be a separate RAG pipeline using pgvector, Qdrant or another retrieval technology. This is a proposed integration, not a claim that Hermes automatically builds a complete company RAG system.

```text
       Hermes Agent
              |
              v
       Company search tool
       (native tool or MCP)
              |
              v
        RAG retrieval service
              |
         +----+----+
         v         v
      Embedding   Search index /
      model       vector database
         +----+----+
              |
              v
        Relevant source passages
              |
              v
       Hermes generates answer
```

**Remember:** Standard RAG retrieves knowledge according to a defined pipeline. Agentic RAG allows an agent to decide how to gather the knowledge it needs.

---

# 7. Complete revision of Day 1 to Day 5

**Learning time: 20 minutes**

## Day 1 – Generative AI & LLM fundamentals

| Concept | Simple meaning |
|---|---|
| Generative AI | AI that generates content such as text, code or images |
| LLM | A model for processing and generating language |
| Token | A unit of text processed by a model |
| Context window | The amount of information available to the model at once |
| Prompt engineering | Designing clear instructions and context |
| Embedding | Numerical representation of information |
| Vector database | Stores and searches vectors |
| Semantic search | Finds information based on meaning |
| Hallucination | A generated claim that is incorrect or unsupported |

## Day 2 – RAG pipelines

```text
Documents -> Extract text -> Chunks -> Embeddings -> Search index
                                                          |
Question -> Query representation -> Retrieve evidence <---+
                                           |
                                           v
                               LLM + relevant evidence
                                           |
                                           v
                                        Answer
```

Key idea: provide relevant external knowledge without needing to retrain the model every time a document changes. Keep the index current and enforce document permissions.

## Day 3 – AI workflows

```text
Trigger -> Prepare input -> AI operation -> Decision -> Action -> Result
```

Key idea: a workflow connects steps, APIs and rules to automate a process. Important terms: prompt chaining, routing, parallelization, validation, human-in-the-loop and retries.

## Day 4 – AI agents and Agentic AI

```text
Goal -> Decide -> Use tool -> Observe result -> Decide again -> Finish
```

Key idea: the model can choose actions rather than following only a fixed sequence. Important terms: planning, tool calling, memory, agent loops, MCP, delegation and guardrails.

## Day 5 – Hermes Agent

```text
Hermes Agent = Agent runtime + Supported LLM + Tools
               + Context + Memory + Skills + Other configured services
```

Key idea: Hermes is a concrete agent application that can reuse information and procedures from earlier tasks, integrate external tools and coordinate recurring work when configured.

## The most important distinctions

| Technology | Question it answers | Analogy |
|---|---|---|
| LLM | How do I understand/generate language? | Brain (simplified analogy) |
| Embedding | How do I compare meaning numerically? | Coordinates on a map |
| Vector database | How do I find similar information? | Searchable library index |
| RAG | Where can I find evidence for my answer? | Open-book exam |
| AI workflow | In what defined sequence do steps run? | Flowchart |
| AI agent | What action should I take next? | Task-oriented assistant |
| Memory | What useful facts should carry over? | Notebook |
| Skill | How should I repeat this task? | Recipe |
| Tool | What operation can I perform? | Instrument |
| MCP | How can I connect to external tools consistently? | Standard connector |
| Agentic RAG | What evidence should I search for next? | Research assistant |
| Hermes Agent | What concrete software coordinates these agent capabilities? | Configurable digital assistant |

---

# 8. Optional portfolio project – AI Employee Support & Project Assistant

## Project description

Imagine your manager assigns you this project:

> Build an AI assistant that answers employee questions using private company documents, checks project ticket status, drafts daily reports and remembers preferred reporting formats. Use an agent runtime with RAG and MCP integrations, and require approval for external actions.

After five days of conceptual learning, you should be able to recognize all the major terms in this description.

## Proposed architecture

```text
     Employee / Manager / Scheduled event
                      |
                      v
              UI / Backend service
              Authentication + roles
                      |
                      v
              +------------------+
              |   Hermes Agent   |
              |  LLM + context   |
              +------------------+
                |      |       |
                |      |       +--> Memory + reporting skills
                |      |
                |      +--> MCP client --> Ticket API / Database
                |
                +--> Document search tool
                           |
                           v
                    RAG retrieval service
                    Search + vector index
                           |
                           v
                    Authorized documents

              Agent combines tool results
                           |
                           v
                Validate sources / data
                           |
                           v
                  Draft or answer user
                           |
                           v
             Approval for external write actions
```

The design is hypothetical. A real implementation could use Hermes or a different agent runtime depending on the requirements. The application must enforce employee access rights at the retrieval and action layers, not merely in a prompt.

## Example scenario A: Employee policy question

User: "How many annual leaves do I have, and can I take leave next Friday?"

- The agent searches the leave policy through the RAG service.
- It checks the employee's personal leave balance through an authorized HR API.
- It combines the policy with the actual balance and explains the procedure.
- If the user requests a leave application, the system asks for necessary confirmation and uses an authorized write operation only if allowed.

## Example scenario B: Daily progress report

User: "Prepare today's progress report for Project Atlas."

The agent uses a reporting skill, fetches authorized ticket data, identifies completed and in-progress work, and generates a draft in the preferred format. It does not invent time spent, completed work or deployment status if those details are absent. A fixed workflow can handle validation and approval before distribution.

## Where each technology is used

| Requirement | Technology |
|---|---|
| Understand employee requests | LLM and prompts |
| Search company documents | Embeddings, search index, RAG |
| Gather information from multiple sources | Agentic RAG / agent tools |
| Connect external systems | API or MCP |
| Coordinate multiple operations | AI workflow and agent loop |
| Reuse report preferences | Persistent memory |
| Reuse reporting instructions | Skills |
| Run the task periodically | Scheduler |
| Prevent unauthorized actions | Application access control and approvals |
| Coordinate the agent capabilities | Hermes Agent or another runtime |

## How to read any AI project description

Ask yourself:

1. What problem does the project solve, and who uses it?
2. Is the model only generating text, or does it need external knowledge?
3. Where does that knowledge come from, and who can access it?
4. Does the process follow predefined steps or make dynamic decisions?
5. Which tools, APIs or MCP servers does the agent need?
6. Does the agent need memory or reusable procedures between sessions?
7. Which operations must be approved by a human?
8. How are source accuracy, errors, costs and successful outcomes checked?

You do not need to know the code yet to answer these architectural questions.

---

# 9. Final self-assessment questions

Try explaining each answer in your own words, using a simple example where possible.

- [ ] 1. What is Generative AI and what is an LLM?
- [ ] 2. What are tokens and the context window?
- [ ] 3. How do embeddings differ from ordinary text?
- [ ] 4. Why do we use vector databases and semantic search?
- [ ] 5. What is hallucination and how can RAG help reduce it?
- [ ] 6. Explain the document indexing and question-answering stages of RAG.
- [ ] 7. What is the difference between RAG and fine-tuning?
- [ ] 8. What is an AI workflow? Give a business example.
- [ ] 9. What is prompt chaining, routing or parallelization?
- [ ] 10. How does an AI agent differ from a fixed workflow?
- [ ] 11. Who actually executes a function requested by an LLM?
- [ ] 12. What is MCP, and how is it different from an API?
- [ ] 13. What is Hermes Agent, and how is it different from a model?
- [ ] 14. What are the main parts of the Hermes Agent architecture?
- [ ] 15. What is the difference between memory, skills and tools?
- [ ] 16. Does saving a skill retrain the language model?
- [ ] 17. How can a scheduled agent prepare a recurring report?
- [ ] 18. What is Agentic RAG and when might you use it?
- [ ] 19. Why are permissions, approvals and stopping rules necessary?
- [ ] 20. Draw and explain a portfolio project using an LLM, RAG, workflows, agents and Hermes.

## Practice exercise (no coding)

Design a helpdesk agent that receives a question about a software bug. It must search technical documentation, look up the associated ticket and draft a response. If it cannot find sufficient evidence, it should ask for missing information or report that the answer is uncertain. Draw its tool calls, retrieval loop, memory/skill inputs and review step on paper.

---

# 10. Suggested learning resources

Search the phrases from the learning schedule on YouTube or Google. Add `Nous Research` to Hermes queries to avoid unrelated products and model-only tutorials. Prefer conceptual videos showing diagrams and demos; skip installation instructions unless you later need them for your actual project.

Official and supplementary references (consulted for this lesson):

1. [Hermes Agent official documentation](https://hermes-agent.nousresearch.com/docs) — start here for the project overview.
2. [Features overview](https://hermes-agent.nousresearch.com/docs/user-guide/features/overview) — broad introduction to available capabilities.
3. [Architecture](https://hermes-agent.nousresearch.com/docs/developer-guide/architecture) — optional; read the high-level design, not the source tree.
4. [Agent loop internals](https://hermes-agent.nousresearch.com/docs/developer-guide/agent-loop) — optional reference for execution concepts.
5. [Persistent memory](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory) — memory behavior and session boundaries.
6. [Official Hermes Agent GitHub repository](https://github.com/NousResearch/hermes-agent) — project scope and model/provider options.
7. [Which file does what?](https://hermes-agent.nousresearch.com/docs/user-guide/which-file-does-what) — distinguish memory, user preferences and project instructions.
8. [Skills system](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) — reusable procedures.
9. [Built-in tools reference](https://hermes-agent.nousresearch.com/docs/reference/tools-reference) — examples of available operations.
10. [Hermes MCP integration](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) — external tool connections.
11. [Hermes security](https://hermes-agent.nousresearch.com/docs/user-guide/security) — permissions and operational safeguards.
12. [Microsoft Learn: Agentic RAG architecture](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-agentic) — when agents can improve retrieval.

## What you can skip for now

Skip installation, server setup, model provider credentials, Python implementation, MCP configuration, custom tool development, vector database deployment, reinforcement learning, model training and production infrastructure. Those are separate implementation tasks.

## Final expected outcome

By the end of Day 5, you should be able to explain how a language model produces responses, how RAG supplies relevant knowledge, how AI workflows automate business steps, how agents choose and execute permitted actions, and how Hermes brings agent capabilities together with memory and skills.

You have a conceptual foundation for discussing AI-related portfolio projects. Practical implementation experience and project-specific architecture will still need to be learned once the actual requirements are available.
