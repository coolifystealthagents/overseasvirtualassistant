import ContactFormInteraction from "./ContactFormInteraction";
import "./standard-contact-form.css";

type Props = { endpoint?: string; encoding?: "json" | "form" };

const industries = ["Professional Services", "Healthcare", "Real Estate", "Financial Services", "Ecommerce", "Technology", "Construction", "Hospitality", "Education", "Nonprofit", "Other"];
const positions = ["Just 1 Position", "2-5 Positions", "6-10 Positions", "11-50 Positions", "51-100 Positions", "101-500 Positions", "501-1,000 Positions", "Over 1,000 Positions"];
const referrals = ["Google", "Email", "LinkedIn", "Reddit", "X / Twitter", "Referral", "ChatGPT / AI", "Outbound Outreach", "Other"];
const countryCodes = [
  ["🇺🇸", "+1", "US"], ["🇨🇦", "+1", "CA"], ["🇮🇩", "+62", "ID"], ["🇵🇭", "+63", "PH"], ["🇬🇧", "+44", "GB"],
  ["🇦🇺", "+61", "AU"], ["🇳🇿", "+64", "NZ"], ["🇸🇬", "+65", "SG"], ["🇮🇳", "+91", "IN"], ["🇦🇪", "+971", "AE"],
  ["🇲🇽", "+52", "MX"], ["🇧🇷", "+55", "BR"], ["🇿🇦", "+27", "ZA"], ["🇩🇪", "+49", "DE"], ["🇫🇷", "+33", "FR"],
] as const;


// These controls are static, trusted site content. Rendering them as HTML lets
// React hydrate the form boundary without hydrating each option and input.
function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function options(values: string[]) {
  return '<option value="" disabled selected>Select...</option>' + values.map(value => {
    const text = escapeHtml(value);
    return `<option value="${text}">${text}</option>`;
  }).join("");
}

const countryOptions = countryCodes.map(([flag, code, country]) =>
  `<option value="${code}|${country}"${country === "US" ? " selected" : ""}>${flag} ${code}</option>`
).join("");

const fields = `
  <input class="sa-hp" name="website_url" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="sa-grid">
    <label>First Name *<input name="firstName" required autocomplete="given-name"></label>
    <label>Last Name *<input name="lastName" required autocomplete="family-name"></label>
  </div>
  <div class="sa-grid">
    <label>Email *<input name="email" type="email" required autocomplete="email"><small>Where should we follow up?</small></label>
    <label>Phone Number *<span class="sa-phone"><select aria-label="Country code">${countryOptions}</select><input name="phoneLocal" type="tel" required autocomplete="tel-national" placeholder="Phone number"></span></label>
  </div>
  <div class="sa-grid">
    <label>Website *<input name="website" type="url" required placeholder="https://example.com" autocomplete="url"></label>
    <label>Company *<input name="companyName" required autocomplete="organization"></label>
  </div>
  <div class="sa-grid">
    <label>How many virtual assistants do you need? *<select name="positions" required>${options(positions)}</select></label>
    <label>What industry is your business in? *<select name="industry" required>${options(industries)}</select></label>
  </div>
  <div class="sa-grid sa-grid-final">
    <label>How Did You Hear About Us? *<select name="referral" required>${options(referrals)}</select></label>
    <label>Message<textarea name="message" rows="2"></textarea></label>
  </div>
  <button type="submit">Start Today With Stealth Agents</button>
`;

export default function StandardContactForm({ endpoint = "/api/submit-lead", encoding = "json" }: Props) {
  return (
    <div className="sa-form-card">
      <h2>Tell us about your business</h2>
      <ContactFormInteraction endpoint={endpoint} encoding={encoding} data-acr-managed="react" markup={fields}/>
    </div>
  );
}
