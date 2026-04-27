const mobileMenuButton = document.querySelector("#mobileMenuButton");
const mobileMenu = document.querySelector("#mobileMenu");

if (mobileMenuButton && mobileMenu) {
  mobileMenuButton.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");
    mobileMenuButton.setAttribute("aria-expanded", String(!isOpen));
    mobileMenuButton.textContent = isOpen ? "☰" : "✕";
  });
}

const demoLeadForm = document.querySelector("#demoLeadForm");
const formSuccessMessage = document.querySelector("#formSuccessMessage");

if (demoLeadForm && formSuccessMessage) {
  demoLeadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formSuccessMessage.classList.remove("hidden");
    demoLeadForm.reset();

    setTimeout(() => {
      formSuccessMessage.classList.add("hidden");
    }, 4500);
  });
}

/* ---------------------------------------
   Shared Helpers
--------------------------------------- */

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
};

const getInitials = (name) => {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

/* ---------------------------------------
   Sales Dashboard Data
--------------------------------------- */

const pipelineStages = [
  {
    name: "New Lead",
    count: 32,
    value: 18400,
    progress: 76
  },
  {
    name: "Contacted",
    count: 24,
    value: 22600,
    progress: 64
  },
  {
    name: "Qualified",
    count: 18,
    value: 30250,
    progress: 58
  },
  {
    name: "Proposal",
    count: 9,
    value: 24750,
    progress: 42
  },
  {
    name: "Closed Won",
    count: 6,
    value: 18600,
    progress: 31
  }
];

const salesLeads = [
  {
    id: 1,
    name: "Amina Kariuki",
    company: "BrightPath Logistics",
    source: "HubSpot Website Form",
    value: 12500,
    status: "New",
    segment: "Mid-Market",
    assignedTo: "Sarah - Sales Rep",
    urgency: "High",
    action: "Call within 2 hours and qualify fleet management needs.",
    impact: "Fast follow-up could prevent this high-value logistics lead from choosing a competitor."
  },
  {
    id: 2,
    name: "David Otieno",
    company: "NovaPay Africa",
    source: "LinkedIn Campaign",
    value: 8400,
    status: "Contacted",
    segment: "Fintech",
    assignedTo: "Brian - Account Executive",
    urgency: "Medium",
    action: "Send follow-up email with pricing options and implementation timeline.",
    impact: "Clear pricing follow-up can move the lead from interest to proposal stage."
  },
  {
    id: 3,
    name: "Grace Wanjiru",
    company: "CarePlus Clinics",
    source: "Referral",
    value: 16200,
    status: "Qualified",
    segment: "Healthcare",
    assignedTo: "Njeri - Senior Sales Rep",
    urgency: "High",
    action: "Schedule product walkthrough focused on patient support workflows.",
    impact: "The healthcare segment has strong expansion potential if the first clinic converts."
  },
  {
    id: 4,
    name: "Michael Mwangi",
    company: "UrbanCart Retail",
    source: "Website CTA",
    value: 9800,
    status: "Proposal",
    segment: "Retail",
    assignedTo: "Kevin - Sales Rep",
    urgency: "High",
    action: "Review proposal terms and prepare an updated quote before close of business.",
    impact: "This deal is close to decision stage and delays may reduce win probability."
  },
  {
    id: 5,
    name: "Sarah Njeri",
    company: "Edulink Systems",
    source: "Webinar",
    value: 6200,
    status: "Closed Won",
    segment: "Education",
    assignedTo: "Sarah - Sales Rep",
    urgency: "Low",
    action: "Hand over customer to onboarding and customer success team.",
    impact: "Clean handoff reduces onboarding friction and improves early customer satisfaction."
  },
  {
    id: 6,
    name: "Brian Kiptoo",
    company: "SwiftDesk Solutions",
    source: "HubSpot Website Form",
    value: 14300,
    status: "New",
    segment: "SaaS",
    assignedTo: "Njeri - Senior Sales Rep",
    urgency: "High",
    action: "Qualify business need and confirm number of support agents.",
    impact: "This lead matches the ideal customer profile and should receive immediate attention."
  },
  {
    id: 7,
    name: "Lydia Moraa",
    company: "GreenLeaf Foods",
    source: "Google Search",
    value: 7200,
    status: "Qualified",
    segment: "Consumer Goods",
    assignedTo: "Brian - Account Executive",
    urgency: "Medium",
    action: "Prepare use-case demo focused on distributor support workflow.",
    impact: "A tailored demo can show clear operational value and improve conversion chances."
  }
];

/* ---------------------------------------
   Sales Helpers
--------------------------------------- */

const getLeadStatusBadgeClass = (status) => {
  if (status === "New" || status === "Proposal") {
    return "badge-danger";
  }

  return "badge-success";
};

const getUrgencyBadgeClass = (urgency) => {
  if (urgency === "High") {
    return "badge-danger";
  }

  return "badge-success";
};

/* ---------------------------------------
   Sales Pipeline Rendering
--------------------------------------- */

const pipelineContainer = document.querySelector("#pipelineStages");

if (pipelineContainer) {
  pipelineContainer.innerHTML = pipelineStages
    .map((stage) => {
      return `
        <article class="rounded-3xl border border-[var(--color-border)] bg-white p-5">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="font-black text-[var(--color-text)]">${stage.name}</h3>
              <p class="mt-1 text-sm font-semibold text-[var(--color-text-muted)]">
                ${stage.count} active leads
              </p>
            </div>

            <span class="badge-success">${formatCurrency(stage.value)}</span>
          </div>

          <div class="mt-5 h-3 overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
            <div
              class="h-full rounded-full bg-[var(--color-accent)]"
              style="width: ${stage.progress}%"
            ></div>
          </div>

          <p class="mt-3 text-xs font-bold text-[var(--color-text-muted)]">
            ${stage.progress}% stage activity
          </p>
        </article>
      `;
    })
    .join("");
}

/* ---------------------------------------
   Lead Rendering + Filters
--------------------------------------- */

const leadTableBody = document.querySelector("#leadTableBody");
const leadCardGrid = document.querySelector("#leadCardGrid");
const leadSearchInput = document.querySelector("#leadSearchInput");
const leadStatusFilter = document.querySelector("#leadStatusFilter");
const emptyLeadState = document.querySelector("#emptyLeadState");

const renderLeadTableRows = (leads) => {
  if (!leadTableBody) return;

  leadTableBody.innerHTML = leads
    .map((lead) => {
      return `
        <tr class="transition hover:bg-[var(--color-surface-muted)]">
          <td class="px-5 py-4">
            <div class="flex items-center gap-3">
              <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-sm font-black text-[var(--color-accent-hover)]">
                ${getInitials(lead.name)}
              </span>

              <div>
                <p class="font-black text-[var(--color-text)]">${lead.name}</p>
                <p class="text-sm text-[var(--color-text-muted)]">${lead.segment}</p>
              </div>
            </div>
          </td>

          <td class="px-5 py-4 font-semibold text-[var(--color-text)]">
            ${lead.company}
          </td>

          <td class="px-5 py-4 text-[var(--color-text-muted)]">
            ${lead.source}
          </td>

          <td class="px-5 py-4 font-black text-[var(--color-text)]">
            ${formatCurrency(lead.value)}
          </td>

          <td class="px-5 py-4 text-sm font-bold text-[var(--color-text-muted)]">
            ${lead.assignedTo}
          </td>

          <td class="px-5 py-4">
            <span class="${getUrgencyBadgeClass(lead.urgency)}">${lead.urgency}</span>
          </td>

          <td class="px-5 py-4">
            <span class="${getLeadStatusBadgeClass(lead.status)}">${lead.status}</span>
          </td>

          <td class="px-5 py-4">
            <button
              class="view-lead-btn rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-black text-[var(--color-text)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
              data-lead-id="${lead.id}"
            >
              View
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
};

const renderLeadCards = (leads) => {
  if (!leadCardGrid) return;

  leadCardGrid.innerHTML = leads
    .map((lead) => {
      return `
        <article class="rounded-3xl border border-[var(--color-border)] bg-white p-5">
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-3">
              <span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-sm font-black text-[var(--color-accent-hover)]">
                ${getInitials(lead.name)}
              </span>

              <div>
                <h3 class="font-black text-[var(--color-text)]">${lead.name}</h3>
                <p class="text-sm font-semibold text-[var(--color-text-muted)]">${lead.company}</p>
              </div>
            </div>

            <span class="${getUrgencyBadgeClass(lead.urgency)}">${lead.urgency}</span>
          </div>

          <div class="mt-5 grid gap-3 rounded-2xl bg-[var(--color-surface-muted)] p-4">
            <div class="flex justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Source</span>
              <span class="text-sm font-black text-[var(--color-text)]">${lead.source}</span>
            </div>

            <div class="flex justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Value</span>
              <span class="text-sm font-black text-[var(--color-text)]">${formatCurrency(lead.value)}</span>
            </div>

            <div class="flex justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Owner</span>
              <span class="text-sm font-black text-[var(--color-text)]">${lead.assignedTo}</span>
            </div>

            <div class="flex justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Status</span>
              <span class="${getLeadStatusBadgeClass(lead.status)}">${lead.status}</span>
            </div>
          </div>

          <button
            class="view-lead-btn mt-4 w-full rounded-xl border border-[var(--color-border)] px-4 py-3 text-sm font-black text-[var(--color-text)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
            data-lead-id="${lead.id}"
          >
            View Business Detail
          </button>
        </article>
      `;
    })
    .join("");
};

const getFilteredLeads = () => {
  const searchValue = leadSearchInput ? leadSearchInput.value.toLowerCase().trim() : "";
  const statusValue = leadStatusFilter ? leadStatusFilter.value : "All";

  return salesLeads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchValue) ||
      lead.company.toLowerCase().includes(searchValue) ||
      lead.source.toLowerCase().includes(searchValue) ||
      lead.segment.toLowerCase().includes(searchValue) ||
      lead.assignedTo.toLowerCase().includes(searchValue);

    const matchesStatus = statusValue === "All" || lead.status === statusValue;

    return matchesSearch && matchesStatus;
  });
};

const renderLeads = () => {
  if (!leadTableBody && !leadCardGrid) return;

  const filteredLeads = getFilteredLeads();

  renderLeadTableRows(filteredLeads);
  renderLeadCards(filteredLeads);

  if (emptyLeadState) {
    emptyLeadState.classList.toggle("hidden", filteredLeads.length > 0);
  }
};

if (leadSearchInput) {
  leadSearchInput.addEventListener("input", renderLeads);
}

if (leadStatusFilter) {
  leadStatusFilter.addEventListener("change", renderLeads);
}

renderLeads();

/* ---------------------------------------
   Lead Modal
--------------------------------------- */

const leadModal = document.querySelector("#leadModal");
const closeLeadModal = document.querySelector("#closeLeadModal");

const modalLeadName = document.querySelector("#modalLeadName");
const modalLeadCompany = document.querySelector("#modalLeadCompany");
const modalLeadValue = document.querySelector("#modalLeadValue");
const modalLeadSource = document.querySelector("#modalLeadSource");
const modalLeadSegment = document.querySelector("#modalLeadSegment");
const modalLeadOwner = document.querySelector("#modalLeadOwner");
const modalLeadStatus = document.querySelector("#modalLeadStatus");
const modalLeadUrgency = document.querySelector("#modalLeadUrgency");
const modalLeadAction = document.querySelector("#modalLeadAction");
const modalLeadImpact = document.querySelector("#modalLeadImpact");

const openLeadModal = (leadId) => {
  if (!leadModal) return;

  const lead = salesLeads.find((item) => item.id === Number(leadId));

  if (!lead) return;

  if (modalLeadName) modalLeadName.textContent = lead.name;
  if (modalLeadCompany) modalLeadCompany.textContent = lead.company;
  if (modalLeadValue) modalLeadValue.textContent = formatCurrency(lead.value);
  if (modalLeadSource) modalLeadSource.textContent = lead.source;
  if (modalLeadSegment) modalLeadSegment.textContent = lead.segment;
  if (modalLeadOwner) modalLeadOwner.textContent = lead.assignedTo;

  if (modalLeadStatus) {
    modalLeadStatus.innerHTML = `<span class="${getLeadStatusBadgeClass(lead.status)}">${lead.status}</span>`;
  }

  if (modalLeadUrgency) {
    modalLeadUrgency.innerHTML = `<span class="${getUrgencyBadgeClass(lead.urgency)}">${lead.urgency} urgency</span>`;
  }

  if (modalLeadAction) modalLeadAction.textContent = lead.action;
  if (modalLeadImpact) modalLeadImpact.textContent = lead.impact;

  leadModal.classList.remove("hidden");
  leadModal.classList.add("flex");
  leadModal.setAttribute("aria-hidden", "false");
};

const closeModal = () => {
  if (!leadModal) return;

  leadModal.classList.add("hidden");
  leadModal.classList.remove("flex");
  leadModal.setAttribute("aria-hidden", "true");
};

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest(".view-lead-btn");

  if (viewButton) {
    openLeadModal(viewButton.dataset.leadId);
  }

  if (event.target === leadModal) {
    closeModal();
  }
});

if (closeLeadModal) {
  closeLeadModal.addEventListener("click", closeModal);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

/* ---------------------------------------
   Support Desk Data
--------------------------------------- */

const supportTickets = [
  {
    id: 2048,
    customer: "Mia Carver",
    company: "UrbanCart Retail",
    subject: "Customer cannot complete checkout",
    message: "Checkout fails after a discount code is applied.",
    status: "Open",
    priority: "High",
    channel: "Live Chat",
    time: "9:59 PM",
    customerTier: "Enterprise",
    slaRisk: "At Risk",
    accountValue: 24000,
    assignedTo: "Kevin - Support Agent",
    impact: "Checkout failure can directly reduce customer revenue and increase churn risk."
  },
  {
    id: 2049,
    customer: "James Otieno",
    company: "NovaPay Africa",
    subject: "Billing invoice not showing",
    message: "Finance team cannot view the latest invoice in the customer dashboard.",
    status: "Pending",
    priority: "Medium",
    channel: "Email",
    time: "10:20 AM",
    customerTier: "Growth",
    slaRisk: "Monitoring",
    accountValue: 8400,
    assignedTo: "Aisha - Billing Support",
    impact: "Delayed billing visibility can slow payment and increase support volume."
  },
  {
    id: 2050,
    customer: "Grace Wanjiru",
    company: "CarePlus Clinics",
    subject: "Password reset link expired",
    message: "User needs a new password reset link for a support manager account.",
    status: "Resolved",
    priority: "Low",
    channel: "Portal",
    time: "11:15 AM",
    customerTier: "Mid-Market",
    slaRisk: "Stable",
    accountValue: 16200,
    assignedTo: "Daniel - Support Agent",
    impact: "Quick resolution protects user productivity and reduces repeat tickets."
  },
  {
    id: 2051,
    customer: "Brian Kiptoo",
    company: "SwiftDesk Solutions",
    subject: "API sync delay with CRM",
    message: "Customer reports delayed lead updates between forms and CRM records.",
    status: "Open",
    priority: "High",
    channel: "HubSpot",
    time: "12:05 PM",
    customerTier: "SaaS",
    slaRisk: "At Risk",
    accountValue: 14300,
    assignedTo: "Kevin - Support Agent",
    impact: "CRM sync delays can cause missed sales follow-ups and affect pipeline accuracy."
  },
  {
    id: 2052,
    customer: "Lydia Moraa",
    company: "GreenLeaf Foods",
    subject: "Agent assignment question",
    message: "Customer wants to know why tickets are being assigned to the wrong team.",
    status: "Pending",
    priority: "Medium",
    channel: "Live Chat",
    time: "1:40 PM",
    customerTier: "Mid-Market",
    slaRisk: "Monitoring",
    accountValue: 7200,
    assignedTo: "Moses - Support Agent",
    impact: "Incorrect routing can slow resolution and create customer frustration."
  },
  {
    id: 2053,
    customer: "Daniel Mwangi",
    company: "BrightPath Logistics",
    subject: "Exported report missing columns",
    message: "The exported customer support report does not include SLA risk and priority.",
    status: "Open",
    priority: "Medium",
    channel: "Email",
    time: "2:10 PM",
    customerTier: "Enterprise",
    slaRisk: "Monitoring",
    accountValue: 12500,
    assignedTo: "Aisha - Billing Support",
    impact: "Missing reporting fields limit manager visibility into support risk."
  },
  {
    id: 2054,
    customer: "Sarah Njeri",
    company: "Edulink Systems",
    subject: "Onboarding guide request",
    message: "Customer is requesting a simplified onboarding guide for new support agents.",
    status: "Resolved",
    priority: "Low",
    channel: "Portal",
    time: "3:25 PM",
    customerTier: "Education",
    slaRisk: "Stable",
    accountValue: 6200,
    assignedTo: "Daniel - Support Agent",
    impact: "Better onboarding material reduces future support workload."
  }
];

/* ---------------------------------------
   Support Helpers
--------------------------------------- */

const getTicketStatusClass = (status) => {
  if (status === "Open") {
    return "badge-danger";
  }

  return "badge-success";
};

const getTicketPriorityClass = (priority) => {
  if (priority === "High") {
    return "badge-danger";
  }

  return "badge-success";
};

const getSlaRiskClass = (slaRisk) => {
  if (slaRisk === "At Risk") {
    return "badge-danger";
  }

  return "badge-success";
};

/* ---------------------------------------
   Ticket Rendering + Filters
--------------------------------------- */

const ticketGrid = document.querySelector("#ticketGrid");
const ticketSearchInput = document.querySelector("#ticketSearchInput");
const ticketStatusFilter = document.querySelector("#ticketStatusFilter");
const ticketPriorityFilter = document.querySelector("#ticketPriorityFilter");
const emptyTicketState = document.querySelector("#emptyTicketState");

const getFilteredTickets = () => {
  const searchValue = ticketSearchInput ? ticketSearchInput.value.toLowerCase().trim() : "";
  const statusValue = ticketStatusFilter ? ticketStatusFilter.value : "All";
  const priorityValue = ticketPriorityFilter ? ticketPriorityFilter.value : "All";

  return supportTickets.filter((ticket) => {
    const matchesSearch =
      ticket.customer.toLowerCase().includes(searchValue) ||
      ticket.company.toLowerCase().includes(searchValue) ||
      ticket.subject.toLowerCase().includes(searchValue) ||
      ticket.channel.toLowerCase().includes(searchValue) ||
      ticket.customerTier.toLowerCase().includes(searchValue) ||
      ticket.assignedTo.toLowerCase().includes(searchValue);

    const matchesStatus = statusValue === "All" || ticket.status === statusValue;
    const matchesPriority = priorityValue === "All" || ticket.priority === priorityValue;

    return matchesSearch && matchesStatus && matchesPriority;
  });
};

const renderTickets = () => {
  if (!ticketGrid) return;

  const filteredTickets = getFilteredTickets();

  ticketGrid.innerHTML = filteredTickets
    .map((ticket) => {
      return `
        <article class="rounded-3xl border border-[var(--color-border)] bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl">
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-sm font-black text-[var(--color-accent-hover)]">
                ${getInitials(ticket.customer)}
              </span>

              <div>
                <h3 class="font-black text-[var(--color-text)]">${ticket.customer}</h3>
                <p class="text-sm font-semibold text-[var(--color-text-muted)]">${ticket.company}</p>
              </div>
            </div>

            <span class="${getTicketPriorityClass(ticket.priority)}">${ticket.priority}</span>
          </div>

          <div class="mt-5">
            <p class="text-xs font-black uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              Ticket #${ticket.id}
            </p>

            <h4 class="mt-2 text-lg font-black leading-6 text-[var(--color-text)]">
              ${ticket.subject}
            </h4>

            <p class="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">
              ${ticket.message}
            </p>
          </div>

          <div class="mt-5 grid gap-3 rounded-2xl bg-[var(--color-surface-muted)] p-4">
            <div class="flex items-center justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Status</span>
              <span class="${getTicketStatusClass(ticket.status)}">${ticket.status}</span>
            </div>

            <div class="flex items-center justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">SLA risk</span>
              <span class="${getSlaRiskClass(ticket.slaRisk)}">${ticket.slaRisk}</span>
            </div>

            <div class="flex items-center justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Customer tier</span>
              <span class="text-sm font-black text-[var(--color-text)]">${ticket.customerTier}</span>
            </div>

            <div class="flex items-center justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Account value</span>
              <span class="text-sm font-black text-[var(--color-text)]">${formatCurrency(ticket.accountValue)}</span>
            </div>

            <div class="flex items-center justify-between gap-4">
              <span class="text-sm font-bold text-[var(--color-text-muted)]">Assigned to</span>
              <span class="text-sm font-black text-[var(--color-text)]">${ticket.assignedTo}</span>
            </div>
          </div>

          <div class="mt-5 rounded-2xl border border-[var(--color-border)] bg-white p-4">
            <p class="text-xs font-black uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              Business impact
            </p>

            <p class="mt-2 text-sm leading-6 text-[var(--color-text)]">
              ${ticket.impact}
            </p>
          </div>

          <div class="mt-5 flex flex-col gap-3 sm:flex-row">
            <button class="btn-primary flex-1">Reply</button>
            <button class="btn-secondary flex-1">Escalate</button>
          </div>
        </article>
      `;
    })
    .join("");

  if (emptyTicketState) {
    emptyTicketState.classList.toggle("hidden", filteredTickets.length > 0);
  }
};

if (ticketSearchInput) {
  ticketSearchInput.addEventListener("input", renderTickets);
}

if (ticketStatusFilter) {
  ticketStatusFilter.addEventListener("change", renderTickets);
}

if (ticketPriorityFilter) {
  ticketPriorityFilter.addEventListener("change", renderTickets);
}

renderTickets();

/* ---------------------------------------
   FAQ Accordion
--------------------------------------- */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const faqItem = question.closest(".faq-item");
    const answer = faqItem.querySelector(".faq-answer");
    const icon = faqItem.querySelector(".faq-icon");

    const isOpen = !answer.classList.contains("hidden");

    answer.classList.toggle("hidden");
    icon.textContent = isOpen ? "+" : "−";
  });
});

/* ---------------------------------------
   Support Request Form
--------------------------------------- */

const supportRequestForm = document.querySelector("#supportRequestForm");
const supportRequestSuccess = document.querySelector("#supportRequestSuccess");

if (supportRequestForm && supportRequestSuccess) {
  supportRequestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    supportRequestSuccess.classList.remove("hidden");
    supportRequestForm.reset();

    setTimeout(() => {
      supportRequestSuccess.classList.add("hidden");
    }, 4500);
  });
}