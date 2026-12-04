# Day 4 – AI Agents & Agentic AI

**Learning time:** 2 hours  
**Level:** Beginner / Fresher  
**Objective:** Understand how an AI agent uses an LLM, tools, memory and feedback to complete a goal. Learn to recognize agent-based architectures in project descriptions without needing to implement them.

On Day 1, you learned how LLMs generate responses. On Day 2, you learned how RAG retrieves information. On Day 3, you learned how AI workflows connect multiple operations. Today, you will learn how an AI system can decide which operation to perform next based on the current situation.

## Learning schedule

| Topic / YouTube or Google search keyword | Time |
|---|---:|
| What are AI agents and how do they work? | 20 min |
| AI agents vs AI workflows vs AI chatbots | 20 min |
| AI agent architecture – planning, memory and tools | 20 min |
| Function calling and tool calling in LLMs | 15 min |
| ReAct agent reasoning and action loop | 15 min |
| Single agent vs multi-agent systems | 15 min |
| What is MCP (Model Context Protocol)? | 15 min |
| **Total** | **120 min** |

The seven core sections form the two-hour study plan. The portfolio example, extra concepts and revision questions are optional reference material. All company policies, IDs, tool calls and results are fictional examples; diagrams are simplified and not tied to a particular framework.

---

# 1. What are AI agents and how do they work?

**Learning time: 20 minutes**

## What is an AI agent?

An AI agent is a software system that uses AI to pursue a goal by selecting actions, using available tools, checking results and deciding what to do next.

A normal LLM primarily generates an output from its input. An agent combines an LLM with software that can perform actions in the outside world, such as searching documents, querying a database or calling an API.

An agent is not necessarily a robot, a new type of LLM or a model trained separately for each task. It is usually an application built around one or more AI models.

## Real-life analogy: A software developer

Imagine your manager assigns you a task:

> Find out why a customer cannot log in and prepare a solution.

Your manager does not tell you every individual step. You decide whether to check the account, inspect error logs, read documentation or ask for additional information. Based on your findings, you decide what to do next.

An AI agent follows a similar pattern, within the tools and permissions provided by its developer. It does not have human judgment or guaranteed understanding.

## Example: A customer support agent

A customer asks:

> Where is my order ORD-102?

A basic chatbot without a connection to the company's systems might tell the customer to visit the order tracking page.

An agent connected to an order API can instead request the order details, see that the order has been shipped, request tracking information if needed, and explain the current status.

```text
Customer: Where is my order ORD-102?
                    |
                    v
            AI Agent / LLM
                    |
          Selects order lookup tool
                    |
                    v
               Order API
                    |
          Returns: Shipped
                    |
                    v
            AI Agent / LLM
                    |
          Selects tracking tool
                    |
                    v
              Tracking API
                    |
        Returns: Expected tomorrow
                    |
                    v
        Answer based on tool results
```

If the order had not been shipped, the agent might not need the tracking tool at all. This is the important difference: the next action depends on the information the agent receives.

## What is Agentic AI?

Agentic AI is a broad term for AI systems designed to pursue objectives with some degree of independence, often taking multiple actions and adapting to feedback. An AI agent is an individual system or component that exhibits such behavior.

The terms are used somewhat differently across companies and frameworks. An agent does not need to have unrestricted autonomy, persistent memory or multiple other agents to qualify.

| Concept | Simple meaning |
|---|---|
| LLM | Processes input and generates text or structured requests |
| AI agent | Uses a model and tools to carry out a goal |
| Agentic AI | The broader approach of goal-directed, adaptive AI systems |
| Autonomy | How much the system can decide without a human specifying every step |
| Environment | External systems the agent can interact with |
| Agent runtime | Application code that executes and controls the agent |

## Basic agent loop

```text
       User Goal
           |
           v
      Decide next step <----------------+
           |                            |
           v                            |
      Request a tool                    |
           |                            |
           v                            |
      Execute tool                      |
           |                            |
           v                            |
      Receive result                    |
           |                            |
           v                            |
      Goal completed? -- No ------------+
           |
          Yes
           |
           v
      Final response
```

In real applications, the agent can also stop because it needs clarification, lacks permission, encounters an error or reaches a time/cost/step limit.

## What can AI agents do?

| Type of agent | Example |
|---|---|
| Customer support | Look up orders, check policies, draft replies |
| Research | Search several sources and prepare a report |
| Coding | Inspect code, propose changes and run allowed tests |
| HR | Retrieve leave policies and check an employee's leave balance |
| IT support | Diagnose an issue using permitted logs and documentation |
| Data analysis | Query approved data and summarize findings |

**Remember:** An AI agent is not just about answering a question. It can choose and execute permitted steps toward a goal, using feedback from those steps.

---

# 2. AI agents vs AI workflows vs AI chatbots

**Learning time: 20 minutes**

## 2.1 Basic AI chatbot

A chatbot is an interface through which a user converses with a system. A basic LLM chatbot may simply receive a question and generate an answer. Other chatbots can use RAG, workflows or agents behind the scenes.

```text
User Question -> LLM -> Answer
```

Example: Explain what an API is.

An LLM can answer this directly without external tools.

## 2.2 RAG chatbot

A RAG chatbot retrieves relevant material from a knowledge base and provides that material to the LLM before generating an answer.

```text
User Question -> Retrieve documents -> LLM -> Grounded answer
```

Example: What is our company's leave policy?

A RAG chatbot might retrieve the relevant HR document and answer using its content. It does not necessarily need to dynamically decide which tools to use.

## 2.3 AI workflow

As you learned on Day 3, an AI workflow connects operations using a path or branching rules designed by the developer.

```text
 New support email
         |
         v
 Classify with LLM
         |
         v
 Developer-defined routing rule
         |
   +-----+-----+
   |           |
 Billing    Technical
   |           |
 Billing    Technical
 queue      queue
```

Even if the LLM classifies an email, the application has already defined how each classification is handled.

## 2.4 AI agent

An agent has some freedom to select the next action from the available tools based on the goal, previous steps and results.

```text
 Customer problem
         |
         v
      AI Agent <----------------+
         |                      |
         v                      |
 Select a suitable tool         |
         |                      |
   +-----+-----+--------+       |
   |           |        |       |
 Search     Order     Ticket    |
 policy     lookup    history   |
   |           |        |       |
   +-----------+--------+       |
         |                      |
         v                      |
     Tool result ---------------+
         |
     When complete
         v
     Final response
```

## Comparison table

| Feature | Basic chatbot | AI workflow | AI agent |
|---|---|---|---|
| Main purpose | Answer or converse | Execute a designed process | Pursue a goal with adaptive actions |
| Next step | Usually answer | Defined by code or rules | Often selected by a model |
| Tools | Optional | As configured | Often selected dynamically |
| Multiple steps | Possible | Common | Common, with feedback |
| Predictability | Depends on model | Usually easier to control | Can vary across runs |
| Example | Explain JavaScript | Classify and route email | Investigate a customer issue |

## Same problem, three approaches

**Problem:** My payment succeeded, but my order is still pending.

- Basic chatbot: explains common reasons for a pending order.
- Workflow: follows the predefined sequence of looking up payment, looking up the order and assigning a support queue.
- Agent: decides which information to check first, notices mismatches, looks up further evidence if necessary, then prepares a resolution or escalates.

## Do we always need an agent?

No. If the steps are known in advance, a fixed workflow is often easier to test, cheaper and more predictable. Use an agent when the task needs variable decisions and investigation, and there are suitable tools and measurable success criteria.

An agent can also run inside a workflow. For example, a workflow may collect the email and identify the customer, an agent may investigate the issue, and the workflow may enforce approval before sending the answer.

```text
Fixed workflow: Receive -> Authenticate -> [Agent investigates] -> Approve -> Send
```

**Remember:** Chatbot describes how a user interacts with a system; workflow and agent describe different ways to organize its behavior. They are not mutually exclusive.

---

# 3. AI agent architecture – planning, memory and tools

**Learning time: 20 minutes**

## Main components

| Component | Simple meaning | Example |
|---|---|---|
| Goal | What the user wants | Investigate order status |
| Instructions | Rules the agent must follow | Never issue refunds without approval |
| LLM | Produces decisions and responses | Select an appropriate tool |
| Planning | Identifies useful steps | Check order, then check tracking |
| Tools | Capabilities provided by the application | API, database, RAG search |
| State | Information about the current run | Order ID, tool results, step count |
| Memory | Stored information that may be retrieved later | User's saved preferences |
| Runtime | Controls calls, execution and stopping | Validates and executes tools |
| Guardrails | Rules and checks that limit actions | Permissions, validation, approval |
| Evaluation | Checks whether output meets requirements | Verify claims against evidence |

## Simplified architecture diagram

```text
                         User / Goal
                              |
                              v
                   +---------------------+
                   | Agent Application   |
                   | Runtime + Rules     |
                   +----------+----------+
                              |
                 +------------+------------+
                 |            |            |
                 v            v            v
           Instructions   LLM / Plan    State / Memory
                              |
                       Tool request
                              |
                              v
                     Validate & authorize
                              |
             +----------------+----------------+
             |                |                |
             v                v                v
           APIs          RAG / Search       Database
             |                |                |
             +----------------+----------------+
                              |
                      Results / Feedback
                              |
                   Back to agent runtime
                              |
                    Finish or continue
```

## 3.1 Planning

Planning means choosing the steps needed to achieve a goal. Some agents create an explicit plan first; others simply select one useful next step at a time. A plan may change when new information arrives.

Example goal: Prepare a report of unresolved high-priority support tickets.

A possible plan is to retrieve open tickets, filter high-priority tickets, check their owners and prepare a summary. If an owner is missing, the agent can flag the issue rather than making up a name.

Planning is not the same as executing. A plan saying "send a report" does not mean a report has actually been sent.

## 3.2 State and memory

State keeps track of the current task. Memory can refer to information saved for later use. Both are managed by the surrounding application, not magically retained by the LLM.

| Type | Purpose | Example |
|---|---|---|
| Current context | Information sent to the model right now | User message and recent tool results |
| Run state | Progress of the task | Completed steps, current ticket ID |
| Persistent memory | Selected information stored across sessions | A user's report format preference |
| Knowledge base | External reference information | Company HR documents |
| Skills | Reusable instructions or procedures | How to prepare a weekly report |

```text
Current task -> Working state -> LLM
                                  ^
                                  |
Future task -> Retrieve relevant saved memory
                     |
              Persistent storage
```

An agent can save information in a database or a file and retrieve it later. It may use embeddings to find relevant memories. This does not necessarily change the weights of its LLM or retrain the model.

Example: A user prefers short reports. If that preference is saved and retrieved on the next run, the agent can use it. If it is not saved or retrieved, the model may not know it.

## 3.3 Tools

A tool is a capability exposed to an agent by its application. The model can request a tool, but the surrounding application must execute it.

| Tool | Example use |
|---|---|
| search_documents | Retrieve a company's policy |
| get_order | Look up an order from an API |
| get_leave_balance | Read approved HR information |
| run_tests | Execute tests in an isolated environment |
| create_ticket | Create a support ticket with permission |
| send_email | Send an approved message |

Read tools fetch information. Write tools modify external state. A write action such as sending an email or issuing a refund deserves stricter controls than an ordinary read.

## 3.4 Runtime and guardrails

The runtime handles calling the model, validating tool requests, enforcing limits, tracking results and deciding when execution must stop.

For example, the model might request a refund, but the backend should independently check the user's authorization, the refund rules and whether human approval is needed. Do not rely on a prompt alone to enforce security.

## 3.5 Feedback and evaluation

A tool response gives the agent new information. If an API returns an error, the agent should not claim the action succeeded. It can retry if safe, choose another method, ask a person or report the failure.

**Remember:** A useful agent is a complete software system. The LLM is one component, while tools, state, permissions and the runtime make actions possible and controllable.

---

# 4. Function calling and tool calling in LLMs

**Learning time: 15 minutes**

## What is function calling?

Function calling lets an LLM request the execution of a function using structured information, typically a tool name and arguments. The application validates that request, executes the function and sends the result back to the model.

Tool calling is a broader term covering requests to use capabilities such as search, code execution or application-defined functions. In ordinary conversations, developers often use the two terms interchangeably.

## Analogy: Restaurant waiter

You tell the waiter you want a pizza. The waiter passes your order to the kitchen. The kitchen prepares it and reports the result. The waiter does not have to cook the pizza personally.

Similarly, an LLM can request a function while the application's backend does the actual work.

## Example: Get an employee's leave balance

User asks:

> How many leave days do I have remaining?

The application offers a tool named `get_leave_balance`. It defines what the tool does and the arguments it accepts. In this hypothetical system, the employee's identity is taken from the verified session, not from an arbitrary model-supplied ID.

**Illustrative tool request:**

```json
{
  "name": "get_leave_balance",
  "arguments": {
    "leave_type": "annual"
  }
}
```

The backend verifies access, calls the HR API and returns an illustrative result:

```json
{
  "leave_type": "annual",
  "remaining_days": 8,
  "status": "success"
}
```

The LLM receives the result and responds:

> You have 8 annual leave days remaining.

## Complete tool calling flow

```text
 User asks a question
          |
          v
 LLM receives question + tool definitions
          |
          v
 LLM requests tool + arguments
          |
          v
 Backend validates permission and input
          |
          v
 Backend executes function / API
          |
          v
 Tool returns result or error
          |
          v
 LLM receives result
          |
          v
 Final answer or another tool request
```

## Tool definition vs tool execution

| Term | Meaning |
|---|---|
| Tool definition | Name, description and accepted argument structure |
| Tool request | What the model asks the application to run |
| Tool execution | Actual software operation |
| Tool result | Data or error returned by the operation |
| Structured output | Predictable response format, often JSON |

JSON is just a data format; a JSON object alone cannot query an API or change a database. Function calling is also not proof that a requested operation has executed successfully.

## Tool calling vs RAG

RAG is a method of retrieving context to ground an answer. Tool calling is a way to request an operation. A RAG retriever can itself be exposed as an agent tool.

For example, an employee asks whether they can take leave next Friday. The agent may call a policy search tool (RAG) and a leave balance tool (HR API). The model combines the results to answer, without assuming that a leave request has been approved.

**Remember:** The LLM chooses or requests a function; the application's backend executes it and returns real data.

---

# 5. ReAct – reasoning and action loop

**Learning time: 15 minutes**

## What is ReAct?

ReAct means Reasoning and Acting. It is an agent pattern in which decisions and actions are interleaved: the system selects an action, observes its result and adapts the next step based on the new information.

ReAct in AI is unrelated to the React JavaScript UI library. You do not need to learn frontend React to understand it.

```text
        Goal / Input
             |
             v
       Select next action <---------------+
             |                            |
             v                            |
       Execute a tool                     |
             |                            |
             v                            |
       Observe the result                 |
             |                            |
       Need more evidence? -- Yes --------+
             |
             No
             |
             v
       Final response
```

The original ReAct research studies combining reasoning and actions. Modern agent implementations do not necessarily expose private model reasoning; a developer can inspect tool calls, results and concise action summaries instead.

## Example: IT support agent

User says: I cannot access the employee portal.

| Step | Observable action | Example result | Next decision |
|---|---|---|---|
| 1 | Check portal status | Service is operational | Check account status |
| 2 | Look up authorized account information | Account is locked | Retrieve unlock procedure |
| 3 | Search IT documentation | User must verify identity | Provide safe next steps |
| 4 | Respond to user | Account locked; explain verification | Stop |

If the portal had been unavailable, the agent could stop after obtaining incident details instead of checking the account.

## Planning vs ReAct

| Planning | ReAct-style execution |
|---|---|
| Identifies a possible sequence of steps | Interleaves actions and feedback |
| Can happen before execution | Occurs during execution |
| A plan may be revised | New observations guide the next step |

These can be combined in one agent. Neither is mandatory for all agents.

## Why is a stopping condition important?

Without limits, an agent may keep calling a tool, increase cost, repeat an action or spend too long investigating. Typical protections include maximum steps, timeouts, retry limits, spending limits and clear success conditions. The agent should also stop and request help when a required action is not authorized.

Example: If a ticket lookup fails repeatedly, return an honest error or escalate rather than continuing indefinitely or inventing a result.

**Remember:** ReAct is a repeated cycle of selecting an action, receiving feedback and choosing the next step until the task is finished or must stop.

---

# 6. Single agent vs multi-agent systems

**Learning time: 15 minutes**

## Single agent

A single agent handles a goal using its own instructions and available tools. One agent may call many tools and perform many model invocations.

```text
                  User Goal
                      |
                      v
                  AI Agent
                      |
          +-----------+-----------+
          |           |           |
      RAG search    API lookup   Database
          |           |           |
          +-----------+-----------+
                      |
                      v
                  Final answer
```

Example: An HR support agent retrieves a leave policy and checks an employee's balance. A second agent is not needed for this task.

## Multi-agent system

A multi-agent system contains multiple agent components that may have distinct instructions, tools or responsibilities and coordinate to achieve a goal.

Example: A portfolio project description generator could have an agent that gathers requirements, an agent that drafts the description and an agent that checks accuracy. They could all use the same underlying LLM model but different instructions and tool permissions.

```text
               Project request
                      |
                      v
             Coordinator agent
                      |
         +------------+------------+
         |                         |
         v                         v
   Research agent             Technical agent
   Finds requirements         Checks architecture
         |                         |
         +------------+------------+
                      |
                      v
                Writing agent
                      |
                      v
                 Review agent
                      |
                      v
                Final report
```

If the coordinator and workers are simply fixed LLM calls with no meaningful decision-making freedom, this may be better described as a multi-step workflow rather than a multi-agent system.

## Common coordination patterns

| Pattern | Simple explanation |
|---|---|
| Sequential | One component completes its work before the next starts |
| Parallel | Several components work independently at the same time |
| Supervisor / workers | A manager delegates tasks to specialist agents |
| Handoff | One agent transfers control to another specialist |
| Review loop | A reviewer checks a draft and may request a revision |

A handoff is not the same as calling another agent as a tool: in the latter, the original agent may remain responsible for the overall task.

## Comparison

| Single agent | Multi-agent |
|---|---|
| Easier to design and debug | More coordination needed |
| Often lower cost and latency | Can require more model calls |
| One main decision-making component | Multiple specialist components |
| Good for many common tasks | Useful when separation provides real value |
| May have many tools | Agents may have different tools and permissions |

Multiple agents do not guarantee better accuracy. They can share the same errors, disagree or create unnecessary communication overhead. Start with a simple design and add specialists only when there is a clear reason.

**Remember:** An agent with five tools is still one agent. Multiple agents means multiple coordinated decision-making components, not simply multiple tools.

---

# 7. MCP – Model Context Protocol

**Learning time: 15 minutes**

## What is MCP?

MCP stands for Model Context Protocol. It is an open standard that helps AI applications connect to external capabilities and information using a common interface.

An AI model alone cannot automatically access every database, file or application. MCP helps an AI application's integration layer discover and use capabilities that an MCP server exposes, subject to authorization.

## Real-life analogy: USB-C

Think of a common connector that allows compatible devices to communicate. MCP plays a similar role for AI application integrations. It standardizes parts of the communication, but does not mean all tools are automatically available, trusted or compatible with every host.

## Without MCP

```text
 AI application
       |
       +--> Custom integration for documents
       +--> Custom integration for ticket system
       +--> Custom integration for database
```

## With MCP

```text
       AI Application (MCP Host)
                  |
      +-----------+-----------+
      |           |           |
   Client A    Client B    Client C
      |           |           |
      v           v           v
  Documents     Tickets     Database
  MCP server   MCP server   MCP server
      |           |           |
   File store  Ticket API   Data service
```

The application still needs compatible MCP servers, connections, credentials and permissions. Existing APIs often remain behind those servers.

## Main components

| Component | Purpose |
|---|---|
| MCP host | The AI application that manages integrations |
| MCP client | The component that communicates with an MCP server |
| MCP server | Exposes selected capabilities from a system |
| Tools | Operations the host may request, such as search or lookup |
| Resources | Information the application can read, such as reference material |
| Prompts | Reusable prompt templates offered by a server |

These are common MCP concepts, not an exhaustive description of every protocol feature. An MCP server may expose only some of them.

## Example: Ticket management integration

User asks:

> What high-priority tickets are assigned to me?

A compatible ticket MCP server exposes a tool for looking up tickets. The host obtains the available tool information, the agent requests the lookup, and the host sends the request to the server. The server accesses the ticket service using the appropriate permissions and returns the results.

```text
 User question
       |
       v
 AI agent within MCP host
       |
       v
 MCP client -> Ticket MCP server -> Ticket API
       ^                                 |
       |                                 |
       +----------- Tool result ---------+
       |
       v
 Agent summarizes authorized ticket data
```

## MCP vs API vs tool calling vs RAG

| Concept | What it does |
|---|---|
| API | Defines how software interacts with a service |
| Tool calling | Allows a model to request an operation |
| MCP | Standardizes how compatible AI applications connect to exposed capabilities |
| RAG | Retrieves information to ground a generated response |
| AI agent | Decides which available operations to request to achieve a goal |

MCP does not replace REST APIs, RAG or tool calling. They can work together. An MCP server can wrap a REST API or provide a document search tool. Not every agent needs MCP, and MCP by itself is not an agent framework.

## Security basics

An MCP server should expose only necessary capabilities. The host and backend must enforce permissions, validate inputs and require approvals for sensitive actions. Treat external content and tool results as potentially untrusted data, even when delivered through MCP.

**Remember:** MCP is a common connection standard for AI applications and external capabilities. The agent chooses what to do; MCP can help it reach a compatible tool or information source.

---

# 8. How all four days connect – portfolio project example

**Optional reference / revision**

## Project: AI-powered employee support agent

Imagine a company wants employees to ask questions about leave, attendance and HR requests from one interface.

The company provides policy PDFs, a leave balance API, a ticket API and an approval system. The agent should answer questions using authorized data and help prepare requests, but it should not automatically approve leave.

### Stage 1: Prepare the knowledge base (Day 2)

```text
 HR policy PDFs -> Extract text -> Chunks -> Embeddings -> Vector database
```

### Stage 2: Receive a user goal (Days 1 and 3)

Employee asks: Can I take two days of annual leave next week?

The workflow authenticates the employee and sends the question to the agent with instructions and available tool definitions.

### Stage 3: Agent investigates (Day 4)

| Agent action | Fictional tool result |
|---|---|
| Search policy | Annual leave requires manager approval |
| Check balance | 8 days remaining |
| Check whether dates are supplied | Specific dates are missing |
| Respond | Explain eligibility and request exact dates |

A grounded answer might be:

> Your annual leave balance is 8 days, so you have sufficient balance for two days. Manager approval is required. Please provide your preferred dates so I can prepare a request.

### Stage 4: Controlled action (Days 3 and 4)

After the employee provides dates and confirms the request, the backend validates it and submits it to the approval workflow. Only the authorized manager or policy-defined approval process can approve it. A successful submission is not the same as approved leave.

### Full architecture

```text
 Employee / Frontend
         |
         v
 Backend: authenticate + validate request
         |
         v
 Workflow: initialize agent task
         |
         v
 Agent runtime + LLM <--------------------------+
         |                                      |
         v                                      |
 Select permitted tool                          |
         |                                      |
   +-----+----------------+----------------+    |
   |                      |                |    |
 RAG policy search    HR balance API    Ticket API
   |                      |                |    |
 Vector database       HR system       Ticket system
   |                      |                |    |
   +----------------------+----------------+    |
         |                                      |
         v                                      |
   Authorized tool results --------------------+
         |
         v
 Answer or prepare proposed action
         |
         v
 Validate / obtain approval if needed
         |
         v
 Execute authorized action and record result
```

MCP could optionally connect the application to the HR or ticket capabilities. A normal API integration would also work.

| Day | Technology | Role in this project |
|---|---|---|
| 1 | LLM and prompt engineering | Understand questions and generate responses |
| 2 | RAG, embeddings, vector database | Retrieve HR policies |
| 3 | AI workflow | Authentication, routing, approvals and logging |
| 4 | AI agent | Select tools and adapt to results |
| 5 | Hermes Agent | Explore a specific agent system, including persistent memory and reusable skills |

---

# 9. Additional concepts to recognize in project descriptions

These topics are optional for the initial study session.

## Agentic RAG

A simple RAG pipeline often performs a designed retrieval step and then generates an answer. Agentic RAG gives a model some discretion over retrieval: whether to retrieve, which source to search, whether to reformulate a query, and whether further evidence is needed.

```text
 Question -> Agent -> Select search source -> Retrieve -> Check evidence
                ^                                          |
                +------------ More needed? ----------------+
                                  |
                             Enough evidence
                                  |
                               Answer
```

Example: A question about company leave and work-from-home rules may require searching two document collections. An agent can decide to make a second retrieval call when the first collection does not contain enough information. More retrieval does not guarantee correctness; the final answer still needs reliable evidence.

## Human in the loop

A human may approve, correct or reject an agent's proposed action. This is especially useful for financial changes, sensitive records, customer communications or other actions with significant consequences.

## Prompt injection

An external document or tool result might contain text pretending to be a system instruction, such as a document asking the agent to ignore its rules and disclose information. The application should treat retrieved content as data, enforce access controls outside the LLM and restrict tools to the permissions needed for the task.

## Observability and evaluation

Observability helps developers see what happened during an agent run: which tools were called, the results, errors, duration and cost. Evaluation checks whether the system achieved its goal accurately and safely. Logs should avoid exposing secrets or unnecessary personal information.

| Risk | Example | Possible protection |
|---|---|---|
| Hallucination | Claims an order was shipped without evidence | Ground answers in tool results |
| Incorrect tool selection | Uses the wrong customer lookup | Clear tool definitions and testing |
| Unauthorized action | Changes someone else's record | Backend authorization |
| Repeated actions | Creates the same ticket twice | Duplicate prevention and safe retry rules |
| Endless loop | Keeps searching without finishing | Step/time/cost limits |
| Tool failure | API is unavailable | Safe fallback and honest error reporting |
| Prompt injection | Untrusted text requests sensitive actions | Separate data from instructions; enforce permissions |

## Technologies to be aware of

You only need to know their broad purpose, not their APIs or installation process.

| Technology | Purpose |
|---|---|
| LangGraph | Orchestrates stateful AI applications and agent control flows |
| CrewAI | Organizes agents and coordinated tasks |
| AutoGen | A Microsoft-originated framework for agent collaboration; may appear in existing projects |
| OpenAI Agents SDK | Provides agent-building abstractions for tools, handoffs and run management |
| n8n | Connects business workflow operations and AI integrations |
| MCP | Standard for connecting AI applications to compatible capabilities |

A framework is not an LLM. It helps developers organize the software around a model. You do not need to choose a framework until you receive actual project requirements.

---

# 10. Quick revision cheat sheet

| Concept | Simple meaning | Analogy |
|---|---|---|
| AI agent | Goal-directed system using AI and tools | Assistant completing a task |
| Agentic AI | Approach using adaptive AI actions | Delegating a goal |
| Autonomy | Freedom to select actions within limits | Choosing your next work step |
| Agent runtime | Software controlling execution | Task supervisor |
| Planning | Choosing steps to achieve a goal | To-do list |
| State | Current task progress | Working notes |
| Persistent memory | Information saved for future use | Saved notebook |
| Tool | Capability the agent can request | Calculator or search engine |
| Function calling | Structured request to run a function | Asking a colleague to perform a task |
| Tool result | Returned data or error | Colleague's report |
| ReAct | Repeated decisions, actions and observations | Investigating and adapting |
| Single agent | One main agent component | Individual worker |
| Multi-agent | Coordinated agent components | Team of specialists |
| Handoff | Transfer of control to another agent | Escalation to specialist |
| MCP | Common integration protocol | Standard connector |
| Agentic RAG | Adaptive knowledge retrieval | Researcher choosing sources |
| Guardrails | Checks that constrain behavior | Safety and permission rules |
| Human in the loop | Human supervision or approval | Manager's approval |
| Tracing | Record of agent operations | Activity log |

## Main flow to memorize

```text
User Goal -> LLM / Agent -> Select Tool -> Execute -> Observe Result
                 ^                                       |
                 +----------- Continue if needed --------+
                                      |
                            Goal complete / stop
                                      |
                                Final response
```

---

# 11. Self-assessment questions

Try answering these in your own words without looking at the notes. You do not need to write code.

- [ ] 1. What is an AI agent?
- [ ] 2. What is Agentic AI?
- [ ] 3. How does an agent differ from an LLM?
- [ ] 4. What is the difference between an AI workflow and an AI agent?
- [ ] 5. Can an agent be used inside a workflow?
- [ ] 6. When should you choose a fixed workflow instead of an agent?
- [ ] 7. What are the main components of an agent?
- [ ] 8. What is planning, and can a plan change?
- [ ] 9. What is the difference between current context, run state and persistent memory?
- [ ] 10. Does saving a memory automatically retrain the LLM?
- [ ] 11. What are tools, and how do read and write tools differ?
- [ ] 12. What is function calling, and who executes the actual function?
- [ ] 13. What is ReAct? How does an agent use feedback?
- [ ] 14. Why does an agent need a stopping condition?
- [ ] 15. What is the difference between single-agent and multi-agent systems?
- [ ] 16. What is MCP, and what are its main components?
- [ ] 17. What is the difference between MCP, an API and tool calling?
- [ ] 18. How can an agent use RAG?
- [ ] 19. Why are guardrails and human approval important?
- [ ] 20. Explain the employee support agent architecture from user question to final action.

## Practice exercise (no coding)

A customer says: "My order has not arrived, and I want a refund."

Draw a simple diagram showing the agent, order lookup tool, delivery tracking tool, refund policy search, approval step and final response. Consider what happens if an API fails or the customer is not eligible for a refund. The correct architecture should never treat the user's request itself as proof that a refund was issued.

---

# 12. Suggested learning resources

Use the search keywords in the learning schedule to find short beginner-friendly videos. Prefer diagrams and conceptual explanations rather than long coding tutorials. The following references explain the underlying patterns and terminology; you do not need to read every section.

- Anthropic: [Building Effective AI Agents](https://www.anthropic.com/research/building-effective-agents) — workflow and agent design patterns.
- OpenAI: [Building agents](https://developers.openai.com/tracks/building-agents) — agent components, tools and orchestration.
- OpenAI: [Agents SDK documentation](https://openai.github.io/openai-agents-python/) — optional reference for framework terminology.
- MCP: [Official Model Context Protocol project](https://modelcontextprotocol.io/) and [MCP architecture documentation](https://github.com/modelcontextprotocol/docs/blob/main/docs/concepts/architecture.mdx) — protocol basics.
- Hugging Face: [MCP key concepts and architecture](https://huggingface.co/learn/context-course/unit2/key-concepts) — beginner-oriented supplementary explanation.
- ReAct: [Reasoning and Acting in Language Models (original paper)](https://arxiv.org/abs/2210.03629) — optional background; no need to study the research mathematics.

## What you can skip today

Skip agent framework installation, Python/JavaScript implementation, MCP server configuration, transport protocol details, advanced planning algorithms, model training, production deployment and complex multi-agent research papers. These can be learned later if your assigned project requires them.

## Expected outcome

After studying the core topics, you should be able to read a description such as "an agentic RAG system with persistent memory and MCP tool integrations" and explain what each component does, how they connect, and which parts require application-level security and control.

**Next topic:** Day 5 – Hermes Agent & Revision. The specific Hermes product should be confirmed against your actual project description; the learning roadmap assumes the Hermes Agent project by Nous Research.
