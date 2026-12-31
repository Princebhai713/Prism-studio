"use client";

import { Scale } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      
      <div className="pt-32 pb-16 px-6 max-w-5xl mx-auto">
        <header className="border-b-2 border-neutral-950 pb-12 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-neutral-950 mb-6 uppercase tracking-tight">
              TERMS & CONDITIONS
            </h1>
            <div className="space-y-2">
              <p className="text-neutral-950 font-bold text-xl">
                Prism Web Studio | Master Service Agreement Protocol
              </p>
              <p className="text-neutral-600 text-sm font-medium">
                Last Updated: August 2026 | Version 4.0
              </p>
            </div>
          </div>
        </header>

        <section className="space-y-20 leading-relaxed text-neutral-700">
          
          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-neutral-950 border-l-8 border-neutral-950 pl-6 py-1">
              1. Introduction
            </h2>
            <div className="space-y-6 text-lg">
              <p>Welcome to Prism Web Studio. This document serves as our Master Service Agreement and outlines the comprehensive Terms and Conditions governing your relationship with our agency. By accessing our website, interacting with our digital platforms, or formally engaging our team for any digital service, you are entering into a legally binding contract. It is crucial that you understand these terms dictate the operational boundaries of our partnership.</p>
              <p>Our primary mission is to engineer high-performance, scalable digital solutions that drive measurable growth for your business. To achieve this level of excellence, we require a structured, transparent working environment. These Terms and Conditions are not merely legal formalities; they are the fundamental rules of engagement designed to protect both your business interests and our agency's creative and technical integrity.</p>
              <p>Transparency is the core pillar of our agency. We have deliberately written these terms to clearly define project scopes, payment milestones, intellectual property rights, and client responsibilities. By explicitly outlining these parameters before project commencement, we eliminate ambiguity, prevent scope creep, and ensure that both teams are perfectly aligned toward a common, successful outcome.</p>
              <p>We reserve the right to modify, update, or revise these Terms and Conditions at any time to reflect changes in our operational procedures or shifts in legal requirements. While we will make reasonable efforts to notify active clients of significant changes, it is ultimately your responsibility to review this page periodically. Continued use of our services following any modifications constitutes your formal acceptance of the updated terms.</p>
            </div>
          </div>

          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-neutral-950 border-l-8 border-neutral-950 pl-6 py-1">
              2. Service Scope and Deliverables
            </h2>
            <div className="space-y-6 text-lg">
              <p>Every project undertaken by Prism Web Studio begins with a detailed Technical Blueprint and Scope of Work (SOW) document. This SOW acts as the definitive guide for the project, outlining the exact features, design elements, and technical specifications we are contracted to deliver. Any service, feature, or integration not explicitly listed in the finalized SOW is considered strictly out of scope.</p>
              <p>We pride ourselves on delivering digital products that meet the highest industry standards. Our development process includes rigorous quality assurance testing, mobile responsiveness checks, and foundational SEO implementation. We guarantee that the final deliverable will function precisely as outlined in the SOW. However, we cannot guarantee specific business outcomes, such as guaranteed sales figures or immediate first-page search engine rankings.</p>
              <p>Client collaboration is essential to the success of our projects. We rely on you to provide necessary assets—such as branding guidelines, high-resolution images, and finalized text content—in a timely manner. Delays in providing these critical materials will inevitably result in corresponding delays to the project timeline. Our agency cannot be held liable for missed deadlines caused by a lack of client responsiveness.</p>
              <p>If you require additions or modifications that fall outside the original Scope of Work, we are happy to accommodate them through a formal Change Request process. These requests will be evaluated by our technical team, and a separate quote and timeline adjustment will be provided. No out-of-scope work will commence until the Change Request has been formally approved and any associated fees have been settled.</p>
            </div>
          </div>

          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-neutral-950 border-l-8 border-neutral-950 pl-6 py-1">
              3. Payment Terms and Financial Obligations
            </h2>
            <div className="space-y-6 text-lg">
              <p>To initiate any project, Prism Web Studio requires an upfront mobilization deposit, typically standardizing at 50% of the total project cost. This deposit secures your position in our development queue and covers the initial phases of strategic planning, wireframing, and architecture design. This initial deposit is strictly non-refundable once our team has commenced active work on your project.</p>
              <p>The remaining balance of the project cost will be tied to specific, predetermined milestones outlined in the SOW. Most commonly, a secondary payment is required upon approval of the visual design, and the final balance must be cleared before the project is deployed to a live, public-facing server. We strictly adhere to this policy: no final code or live deployments will be released until all financial obligations are met in full.</p>
              <p>We accept various modern payment methods for your convenience, including UPI, NEFT/RTGS bank transfers, Razorpay/Cards, and international wire transfers. All invoices are issued with a strict 7-day payment window. Failure to clear invoices within this timeframe may result in an immediate pause on all project development until the outstanding balance is resolved.</p>
              <p>In the event of a project cancellation initiated by the client after work has begun, you will be billed for the hours logged and resources expended up to the exact point of cancellation. If the calculated cost of the completed work exceeds the initial deposit, an invoice for the difference will be issued. Any completed design assets or code will remain the property of Prism Web Studio until the final cancellation invoice is paid.</p>
            </div>
          </div>

          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-neutral-950 border-l-8 border-neutral-950 pl-6 py-1">
              4. Intellectual Property Rights
            </h2>
            <div className="space-y-6 text-lg">
              <p>Upon the complete and final payment of all outstanding invoices, Prism Web Studio transfers the intellectual property rights of the finalized, client-specific deliverables to you. This means you will own the final website design, the custom frontend code, and any brand-specific graphics we created explicitly for your project. You are free to use, modify, and distribute these finalized assets as you see fit for your business operations.</p>
              <p>However, Prism Web Studio retains full ownership and intellectual property rights over any proprietary code libraries, base frameworks, background algorithms, and pre-existing software modules that we utilize to build your project. These underlying technologies are our agency's trade secrets. You are granted a perpetual, non-exclusive license to use these underlying codes solely as part of the finalized product we delivered, but you may not extract, resell, or distribute them independently.</p>
              <p>We reserve the right to showcase the completed project in our agency's digital portfolio, social media channels, and marketing materials. This includes displaying screenshots, discussing the technical challenges overcome, and linking to the live website. If your project involves highly sensitive, unreleased products or requires a strict Non-Disclosure Agreement (NDA), this must be negotiated and signed prior to the commencement of the project.</p>
              <p>You, as the client, guarantee that any assets you provide to us—including text, images, logos, and third-party software—are either owned by you or you possess the appropriate licenses to use them. Prism Web Studio will not be held liable for any copyright infringement or intellectual property disputes arising from materials provided by the client. You agree to indemnify and hold our agency harmless against any such legal claims.</p>
            </div>
          </div>

          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-neutral-950 border-l-8 border-neutral-950 pl-6 py-1">
              5. Warranties and Limitation of Liability
            </h2>
            <div className="space-y-6 text-lg">
              <p>Prism Web Studio provides a standard 30-day bug-fix warranty period following the official launch of your project. During this window, our team will rapidly address and resolve any technical defects or code errors that cause the website to function contrary to the agreed-upon Scope of Work. This warranty strictly covers our code; it does not cover issues caused by third-party server outages, malicious hacking attempts, or modifications made by your internal team post-launch.</p>
              <p>Beyond this initial 30-day warranty, our services and deliverables are provided on an "as is" and "as available" basis, without any implied warranties of merchantability or fitness for a particular purpose. While we engineer our products to the highest standards, we cannot guarantee that the website will be completely immune to future technological shifts, browser updates, or sophisticated cyber-attacks. Ongoing security and maintenance require a separate, dedicated retainer agreement.</p>
              <p>Under no circumstances shall Prism Web Studio, its directors, employees, or contractors be held liable for any indirect, incidental, consequential, or punitive damages arising from the use of our services or deliverables. This includes, but is not limited to, loss of revenue, loss of data, business interruption, or damage to your brand reputation resulting from website downtime or technical failures.</p>
              <p>In the event that a legal dispute arises, our maximum total liability to you, regardless of the nature of the claim (whether in contract, tort, or otherwise), shall be strictly limited to the total amount of fees you have paid to Prism Web Studio for the specific project in question over the twelve (12) months preceding the incident. This limitation of liability is a fundamental element of our contract and reflects a fair allocation of risk.</p>
            </div>
          </div>

          <div className="space-y-8 animate-in fade-in duration-500">
            <h2 className="text-3xl font-bold text-neutral-950 border-l-8 border-neutral-950 pl-6 py-1">
              6. Contact Information
            </h2>
            <div className="space-y-6 text-lg">
              <p>We are committed to maintaining open and professional lines of communication with all our clients. If you have any questions regarding these Terms and Conditions, or if you need to serve our agency with an official legal notice or document, you must direct your correspondence to our official support and legal channel.</p>
              <p>For all matters concerning terms, agreements, billing disputes, or legal notifications, please email our team at <b>{siteConfig.emails.business}</b>. We treat these communications with the utmost seriousness, and our administrative or legal team is committed to providing a thorough response within 48 business hours.</p>
              <p>For day-to-day project communication, technical support requests, bug reports, or general assistance, please utilize our dedicated help desk at <b>{siteConfig.emails.business}</b>. Please note that critical project approvals or changes to the Scope of Work communicated via phone calls or instant messaging are not considered legally binding until they are formally confirmed via email.</p>
              <p>Engaging with Prism Web Studio signifies that you have read, understood, and unreservedly agreed to every point outlined in these Terms and Conditions. We are passionate about engineering digital excellence and look forward to scaling your business within this structured, transparent framework.</p>
            </div>
          </div>

          <div className="pt-16 border-t border-neutral-200 flex flex-col items-center text-center gap-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-700 bg-neutral-50 border border-neutral-200 px-6 py-2.5 rounded-lg">
              <Scale size={14} className="text-neutral-950" /> Agency Governance Protocol Activated
            </div>
            <p className="text-sm text-neutral-600 max-w-2xl leading-relaxed">
              This master agreement represents our legal commitment to service excellence. 
              By engaging with Prism Web Studio, you authorize our technical and creative teams to operate within these predefined protocols.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
