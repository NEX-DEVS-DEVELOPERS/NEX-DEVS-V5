# Product Requirements Document (PRD): LionsPath OmniPresent Outreach System n8n Agent

**Author:** Manus AI

**Date:** October 19, 2025

## 1. Introduction

This document outlines the step-by-step execution plan for building the LionsPath OmniPresent Outreach System as an n8n agent. The plan is structured into three main stages, detailing the nodes and configurations required for Cursor+MCP to generate the corresponding n8n workflow JSON file. The system aims to automate the entire customer lifecycle, from lead generation and multi-channel outreach to nurturing, sales, onboarding, and customer support.

## 2. System Overview (Recap from Analysis)

The LionsPath OmniPresent Outreach System is a comprehensive automation solution designed to manage and execute various outreach and follow-up strategies. It integrates multiple communication channels and workflow stages to ensure continuous engagement with leads and clients. The core components include a central data store, various outreach tools (Email, Physical Mail, LinkedIn, SMS, Social Media DM), nurturing sequences, sales processes, and customer support functionalities.

## 3. PRD Execution Plan: Step-by-Step for Cursor+MCP

This section details the phased approach for Cursor+MCP to construct the n8n workflow. Each step specifies the node name, its purpose, and key configuration considerations.

### Stage 1: Initial Setup and Core Workflow Definition

This stage focuses on establishing the foundational elements of the n8n workflow, including the trigger, data management, and the initial multi-channel outreach mechanisms.

1.  **Start Node (Trigger)**
    *   **Node Name:** `Start`
    *   **Purpose:** Initiates the entire workflow. This will likely be a `Webhook` node for external triggers (e.g., new lead submission) or a `Cron` node for scheduled lead processing.
    *   **Configuration Notes:**
        *   If `Webhook`: Define the endpoint URL and expected payload structure.
        *   If `Cron`: Specify the schedule for execution (e.g., daily, hourly).

2.  **Data Store Integration (CRM/Database)**
    *   **Node Name:** `Get Leads from Data Store`
    *   **Purpose:** Retrieves lead information from the central data store (e.g., CRM, Google Sheets, internal database) to process for outreach.
    *   **Configuration Notes:**
        *   **Node Type:** Depending on the data store, this could be a `CRM` node (e.g., Salesforce, HubSpot), `Google Sheets` node, `PostgreSQL` node, `MySQL` node, or a custom `HTTP Request` node if an API is used.
        *   **Credentials:** Ensure appropriate API keys or authentication details are configured.
        *   **Query:** Define the query to fetch new or eligible leads for outreach.

3.  **Cold Traffic/Abraham System (Lead Generation)**
    *   **Node Name:** `Generate New Leads (Abraham System)`
    *   **Purpose:** Integrates with the 

Abraham System to find and add new leads. This might be a separate n8n workflow triggered by this one, or an external API call.
    *   **Configuration Notes:**
        *   **Node Type:** Could be an `HTTP Request` node to an external lead generation service or another n8n `Webhook` node if the Abraham System is a separate n8n workflow.
        *   **Data Mapping:** Map the output of this node to the lead data structure.

4.  **Multi-Channel Outreach - Email Agent**
    *   **Node Name:** `Send Email Sequence (SmartLeads/Instantly)`
    *   **Purpose:** Sends a predefined sequence of emails to the leads.
    *   **Configuration Notes:**
        *   **Node Type:** `Email Send` node, or integration with an email marketing platform like `SendGrid`, `Mailgun`, or a custom `HTTP Request` to an email API (e.g., Instantly.ai).
        *   **Templates:** Define email content for Day 1, Day 2, Day 3, Day 4.
        *   **Scheduling:** Implement delays between emails using `Wait` nodes or scheduled executions.
        *   **Personalization:** Use lead data to personalize emails.

5.  **Multi-Channel Outreach - Physical Mailer**
    *   **Node Name:** `Send Physical Mailer`
    *   **Purpose:** Initiates sending of physical mail to leads.
    *   **Configuration Notes:**
        *   **Node Type:** Likely an `HTTP Request` node to a physical mail API service (e.g., Lob.com).
        *   **Templates:** Specify mailer content and recipient details.
        *   **Conditional Logic:** May include conditions based on lead status.

6.  **Multi-Channel Outreach - LinkedIn Tool**
    *   **Node Name:** `LinkedIn Outreach (SalesNav/Messaging Tool)`
    *   **Purpose:** Performs outreach via LinkedIn, potentially connecting and sending messages.
    *   **Configuration Notes:**
        *   **Node Type:** Could be an `HTTP Request` node to a LinkedIn automation tool's API or a custom `Puppeteer` node for browser automation (if API is not available).
        *   **Actions:** Define actions like connection requests, message sending.
        *   **Delays:** Implement appropriate delays to avoid rate limits.

7.  **Multi-Channel Outreach - SMS**
    *   **Node Name:** `Send SMS (Drip/Autodial)`
    *   **Purpose:** Sends SMS messages and potentially initiates autodialing.
    *   **Configuration Notes:**
        *   **Node Type:** `Twilio` node, `Nexmo` node, or an `HTTP Request` node to an SMS API.
        *   **Templates:** Define SMS content.
        *   **Conditional Logic:** For autodialing, integrate with a call management system.

8.  **Multi-Channel Outreach - Social Media DM Tool**
    *   **Node Name:** `Send Social Media DM`
    *   **Purpose:** Sends direct messages on social media platforms.
    *   **Configuration Notes:**
        *   **Node Type:** `HTTP Request` node to specific social media APIs (e.g., Facebook Messenger API) or a `Puppeteer` node for automation.
        *   **Platforms:** Specify target platforms (e.g., Facebook, Instagram).
        *   **Content:** Define DM content.

### Stage 2: Nurturing, Engagement, and Qualification

This stage focuses on managing lead engagement, implementing follow-up sequences, and qualifying leads for sales.

1.  **Lead Engagement Tracking**
    *   **Node Name:** `Track Engagement`
    *   **Purpose:** Monitors lead interactions (email opens, clicks, replies, website visits, etc.) to determine their engagement level.
    *   **Configuration Notes:**
        *   **Node Type:** `Webhook` (for tracking pixels/events), `Email Read` (if available), `HTTP Request` to analytics platforms.
        *   **Data Storage:** Update lead records in the data store with engagement metrics.

2.  **Conditional Logic (Lead Scoring/Branching)**
    *   **Node Name:** `Lead Qualification`
    *   **Purpose:** Evaluates lead engagement and behavior to determine the next action (e.g., move to short nurture, long nurture, sales).
    *   **Configuration Notes:**
        *   **Node Type:** `IF` node or `Switch` node.
        *   **Conditions:** Define rules based on engagement scores, replies, specific actions.

3.  **Short Nurture Sequence**
    *   **Node Name:** `Short Nurture Follow-up`
    *   **Purpose:** A more intensive follow-up for highly engaged leads.
    *   **Configuration Notes:**
        *   **Node Type:** Combination of `Email Send`, `Twilio` (for SMS), and `Wait` nodes.
        *   **Frequency:** Higher frequency of communication over a shorter period.
        *   **Content:** Focused on immediate value proposition.

4.  **Long Nurture Sequence**
    *   **Node Name:** `Long Nurture Follow-up`
    *   **Purpose:** Sustained engagement for leads that are not immediately sales-ready.
    *   **Configuration Notes:**
        *   **Node Type:** Combination of `Email Send`, `Twilio` (for SMS), and `Wait` nodes.
        *   **Frequency:** Lower frequency of communication over an extended period.
        *   **Content:** Educational, value-driven content.

5.  **Blogs/Newsletters Integration**
    *   **Node Name:** `Send Blog/Newsletter Updates`
    *   **Purpose:** Distributes content marketing materials to relevant leads.
    *   **Configuration Notes:**
        *   **Node Type:** `Email Send` node, potentially integrated with a content management system (CMS) or RSS feed reader.
        *   **Segmentation:** Send relevant content based on lead interests.

6.  **Call Scheduling/Booking**
    *   **Node Name:** `Schedule Call (Calendly/Booking Tool)`
    *   **Purpose:** Facilitates booking calls with qualified leads.
    *   **Configuration Notes:**
        *   **Node Type:** `HTTP Request` node to a scheduling API (e.g., Calendly, Acuity Scheduling).
        *   **Automation:** Send booking links and confirm appointments.

### Stage 3: Sales, Onboarding, and Customer Success

This stage covers the conversion of qualified leads into customers, their onboarding process, and ongoing customer support.

1.  **Ad for In-Depth Automation Follow-up**
    *   **Node Name:** `Trigger Targeted Ads`
    *   **Purpose:** Launches targeted advertising campaigns for leads showing high interest.
    *   **Configuration Notes:**
        *   **Node Type:** `HTTP Request` node to advertising platforms (e.g., Facebook Ads API, Google Ads API).
        *   **Audience:** Define custom audiences based on lead data.
        *   **Budget/Campaign:** Specify campaign details.

2.  **Contracts Management**
    *   **Node Name:** `Send & Manage Contracts`
    *   **Purpose:** Automates the process of sending, signing, and tracking contracts.
    *   **Configuration Notes:**
        *   **Node Type:** `HTTP Request` node to e-signature platforms (e.g., DocuSign, PandaDoc).
        *   **Templates:** Use dynamic templates for contracts.
        *   **Status Tracking:** Update CRM with contract status.

3.  **Client Onboarding**
    *   **Node Name:** `Onboard New Client`
    *   **Purpose:** Guides new clients through the onboarding process.
    *   **Configuration Notes:**
        *   **Node Type:** Combination of `Email Send`, `Task Management` (e.g., Trello, Asana), and `Wait` nodes.
        *   **Checklist:** Automate onboarding tasks and notifications.

4.  **Invoicing and Payment**
    *   **Node Name:** `Generate & Send Invoice`
    *   **Purpose:** Creates and sends invoices, and tracks payments.
    *   **Configuration Notes:**
        *   **Node Type:** `HTTP Request` node to accounting software (e.g., QuickBooks, Xero) or payment gateways (e.g., Stripe, PayPal).
        *   **Recurrence:** Schedule recurring invoices if applicable.
        *   **Payment Tracking:** Update payment status in CRM.

5.  **Customer Success/Support**
    *   **Node Name:** `Handle Customer Support`
    *   **Purpose:** Manages customer inquiries and provides support.
    *   **Configuration Notes:**
        *   **Node Type:** Integration with a helpdesk system (e.g., Zendesk, Intercom) via `HTTP Request` or dedicated n8n nodes.
        *   **Routing:** Route inquiries to appropriate support agents.
        *   **Notifications:** Send automated responses and updates.

## 4. Conclusion

This PRD provides a detailed blueprint for developing the LionsPath OmniPresent Outreach System n8n agent. By following these step-by-step instructions, Cursor+MCP can generate the necessary JSON file, enabling the automated execution of complex outreach and client management workflows. The modular design ensures that each component can be developed, tested, and integrated systematically, leading to a robust and efficient automation solution.
