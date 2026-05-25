console.log("ClarityLayer Prototype Loaded");

/* -----------------------------
   DOM ELEMENTS
----------------------------- */

const sendBtn = document.querySelector(".send-btn");
const textarea = document.querySelector("textarea");
const chatArea = document.getElementById("chat-area");

sendBtn.addEventListener("click", sendMessage);

/* -----------------------------
   SCENARIOS DATA
----------------------------- */

const scenarios = {

  cover: {

    topbarTitle: 'Cover Letter — McKinsey Application',
    tag: 'High Stakes',
    tagColor: 'orange',

    messages: [

      {
        role: 'user',
        text: 'Write me a strong cover letter for McKinsey.'
      },

      {
        role: 'claude',

        text: `
          <p>Here's a strong cover letter for your McKinsey application.</p>

          <p>
            I highlighted your BCG consulting experience,
            MBA positioning, and leadership narrative.
          </p>
        `,

        clarityLayer: {

          assumptions: [
            'You are applying for an Associate role.',
            'You want an impact-first narrative.',
            'You have measurable consulting metrics.'
          ],

          uncertainties: [
            {
              text: 'NGWL program status',
              reason: 'Program may no longer be active.'
            }
          ],

          reasoning:
            'I optimized the draft for consulting-style communication.',

          verifyPrompts: [
            'Verify NGWL status',
            'Verify consulting metrics'
          ],

          perspectiveGap:
            'Different recruiters may prefer narrative vs credentials framing.'
        }
      }
    ],

    hints: [
      'Make the opening stronger',
      'Verify metrics',
      'Rewrite leadership section'
    ]
  },

  research: {

    topbarTitle: 'Competitive Analysis — Fintech Startup',
    tag: 'Research',
    tagColor: 'teal',

    messages: [

      {
        role: 'user',
        text: 'Who are the top UPI players in India?'
      },

      {
        role: 'claude',

        text: `
          <p>PhonePe, Google Pay, and Paytm remain major players.</p>

          <p>
            Market share shifts frequently depending on NPCI monthly reports.
          </p>
        `,

        clarityLayer: {

          assumptions: [
            'You want transaction volume rankings.'
          ],

          uncertainties: [
            {
              text: 'Exact market share',
              reason: 'Figures change monthly.'
            }
          ],

          reasoning:
            'I used publicly available UPI trend data.',

          verifyPrompts: [
            'Check latest NPCI bulletin'
          ],

          perspectiveGap:
            'Revenue share differs from transaction share.'
        }
      }
    ],

    hints: [
      'Verify NPCI numbers',
      'What about WhatsApp Pay?',
      'Show revenue comparison'
    ]
  },

  conflict: {

    topbarTitle: 'Conflicting Outputs — Notice Period',
    tag: 'Conflict Detected',
    tagColor: 'orange',

    messages: [

      {
        role: 'user',
        text: 'Is notice period in Indian tech usually 60 or 90 days?'
      },

      {
        role: 'claude',

        text: `
          <p>
            Both are common depending on company type.
          </p>

          <p>
            Large product companies often use 90 days,
            startups commonly use 30–60 days.
          </p>
        `,

        clarityLayer: {

          assumptions: [
            'You are asking about software companies.'
          ],

          uncertainties: [
            {
              text: 'Company-specific variation',
              reason: 'Policies vary heavily.'
            }
          ],

          reasoning:
            'The answer depends on company stage and hiring model.',

          verifyPrompts: [
            'Check your employment contract'
          ],

          perspectiveGap:
            'Recruiters and HR view notice periods differently.'
        }
      }
    ],

    hints: [
      'Can I negotiate notice period?',
      'What if company wants immediate joining?'
    ]
  },

  reflection: {

    topbarTitle: 'Reflection Mode',
    tag: 'Reflection',
    tagColor: 'teal',

    messages: [

      {
        role: 'user',
        text: 'Can you reflect on the earlier application advice?'
      },

      {
        role: 'claude',

        text: `
          <p>
            Reflection mode helps analyze previous outputs
            and identify where assumptions created risk.
          </p>
        `,

        clarityLayer: {

          assumptions: [
            'You want retrospective analysis.'
          ],

          uncertainties: [
            {
              text: 'Original assumptions may be outdated',
              reason: 'External programs and policies change frequently.'
            }
          ],

          reasoning:
            'Reflection improves calibration over time.',

          verifyPrompts: [
            'Check outdated references',
            'Review assumptions used earlier'
          ],

          perspectiveGap:
            'Users often trust polished language more than verified accuracy.'
        }
      }
    ],

    hints: [
      'Show earlier mistakes',
      'What assumptions failed?',
      'How can I verify better?'
    ]
  }

};

/* -----------------------------
   LOAD SCENARIO
----------------------------- */

let currentScenario = "cover";

function loadScenario(id, clickedTab) {

  currentScenario = id;

  const scenario = scenarios[id];

  if (!scenario) return;

  /* Active tab */

  document.querySelectorAll(".scenario-tab")
    .forEach(tab => tab.classList.remove("active"));

  if (clickedTab) {
    clickedTab.classList.add("active");
  }

  /* Update title */

  document.querySelector(".topbar-title")
    .textContent = scenario.topbarTitle;

  /* Update tag */

  const tag = document.querySelector(".tag-pill");

  tag.className = `tag-pill tag-${scenario.tagColor}`;

  tag.innerHTML = `
    <div class="tag-dot"></div>
    ${scenario.tag}
  `;

  /* Render */

  renderMessages(scenario.messages);

  renderHints(scenario.hints);
}

/* -----------------------------
   RENDER MESSAGES
----------------------------- */

function renderMessages(messages) {

  chatArea.innerHTML = "";

  messages.forEach(msg => {

    const messageEl = buildMessage(msg);

    chatArea.appendChild(messageEl);

  });

}

/* -----------------------------
   BUILD MESSAGE
----------------------------- */

function buildMessage(msg) {

  const row = document.createElement("div");

  row.className =
    "msg-row" + (msg.role === "user" ? " user" : "");

  /* Claude avatar */

  if (msg.role === "claude") {

    const avatar = document.createElement("div");

    avatar.className = "msg-avatar claude";
    avatar.textContent = "C";

    row.appendChild(avatar);
  }

  /* Body */

  const body = document.createElement("div");

  body.className = "msg-body";

  /* Bubble */

  const bubble = document.createElement("div");

  bubble.className =
    "bubble " + msg.role;

  bubble.innerHTML = msg.text;

  body.appendChild(bubble);

  /* Clarity */

  if (msg.clarityLayer) {

    body.appendChild(
      buildClarityLayer(msg.clarityLayer)
    );
  }

  row.appendChild(body);

  /* User avatar */

  if (msg.role === "user") {

    const avatar = document.createElement("div");

    avatar.className = "msg-avatar user";
    avatar.textContent = "JM";

    row.appendChild(avatar);
  }

  return row;
}

/* -----------------------------
   BUILD CLARITY
----------------------------- */

function buildClarityLayer(cl) {

  const wrapper = document.createElement("div");

  wrapper.className = "clarity-wrapper";

  wrapper.innerHTML = `

    <div class="clarity-header">

      <div class="clarity-header-left">

        <div class="clarity-badge">
          ◈ ClarityLayer
        </div>

        <span class="clarity-label">
          Evaluation Notes
        </span>

      </div>

    </div>

    <div class="cl-summary-row">

      <div class="cl-summary-item">
        <div class="cl-summary-dot teal"></div>
        ${cl.assumptions.length} assumptions
      </div>

      <div class="cl-summary-item">
        <div class="cl-summary-dot orange"></div>
        ${cl.uncertainties.length} uncertainties
      </div>

    </div>

  `;

  return wrapper;
}

/* -----------------------------
   RENDER HINTS
----------------------------- */

function renderHints(hints) {

  const container =
    document.querySelector(".input-hints");

  container.innerHTML = "";

  hints.forEach(hint => {

    const chip = document.createElement("div");

    chip.className = "hint-chip";

    chip.textContent = hint;

    chip.onclick = () => {

      textarea.value = hint;

    };

    container.appendChild(chip);

  });

}

/* -----------------------------
   SEND MESSAGE
----------------------------- */

function sendMessage() {

  const text = textarea.value.trim();

  if (!text) return;

  /* User message */

  const row = document.createElement("div");

  row.className = "msg-row user";

  row.innerHTML = `
    <div class="msg-body">

      <div class="bubble user">
        ${text}
      </div>

    </div>

    <div class="msg-avatar user">
      JM
    </div>
  `;

  chatArea.appendChild(row);

  textarea.value = "";

  /* Fake AI response */

  setTimeout(() => {

    const aiRow = document.createElement("div");

    aiRow.className = "msg-row";

    aiRow.innerHTML = `
      <div class="msg-avatar claude">
        C
      </div>

      <div class="msg-body">

        <div class="bubble claude">

          I received your message:
          <br><br>

          "${text}"

        </div>

      </div>
    `;

    chatArea.appendChild(aiRow);

    chatArea.scrollTop = chatArea.scrollHeight;

  }, 700);
}

/* -----------------------------
   INITIAL LOAD
----------------------------- */

window.onload = () => {

  const firstTab =
    document.querySelector(".scenario-tab.active");

  loadScenario("cover", firstTab);

};