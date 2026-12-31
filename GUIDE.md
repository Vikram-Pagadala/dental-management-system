# Dentora walkthrough

1. On the welcome page choose **Fill account details**, then **Open sample workspace**.
2. In the sticky top bar click **Explore guide**. Use **Show control** to switch to the relevant page and highlight the exact button. Use **Next** to advance, or reopen the guide at any time.
3. On **Overview**, change **Practice date** to see recorded visits for that date. Select the metric to jump to its detail screen.
4. Choose **Appointments** in the left sidebar (bottom scrolling nav on phones). Click **+ Add record**, select a sample patient, dentist and chair, choose a date/time and select **Save record**. Conflicts for any of those resources are rejected. For a scheduled appointment click **Checked in**, then **In chair**, then **Completed**. Cancellation releases its appointment window.
5. Click **Tooth chart**, choose the sample patient dropdown, and click any numbered FDI adult tooth. Select an example observation and **Save record**. This is a recording tool, not clinical diagnosis.
6. Visit **Treatment plans**, **Billing**, **Supplies**, **Sterilization log**, or **Follow-ups**. Use **+ Add record**, **Edit**, or confirmed **Delete**. Values in paise are integer minor units (100 paise = ₹1). Sterilization review is an administrative entry only.
7. Find a record with the table search field; sort with the adjacent selector and arrow. Export a module using **CSV ↓**, or choose **Reports** for all modules.
8. Click **Staff & payroll** above the dashboard. Use Staff, Leave, Shifts, and Payroll tabs to work through sample employees, requests, schedules and draft calculation. Leave/shift conflicts are rejected.
9. Choose **WhatsApp drafts**, select an unedited generic template, and open WhatsApp only when ready. The workspace never sends a message automatically. Never include real patient details.
10. In the top bar, use **Light / Dark / System**, or the half-circle button for a direct toggle. Your preference stays in this browser.
11. Use **Search** or Ctrl/Cmd + K for feature search. Select **Settings** to find contributor links and reset practice data. Reset does not change workforce records.

All records are sample-only and local. No real patient information, diagnosis, booking, payment or clinical assurance.

All monetary values are INR (₹). Rate and amount inputs use integer paise (100 paise = ₹1); displayed totals use Indian rupee formatting.

Downloaded billing and treatment-plan CSV files label money columns with `_inr_paise`; numeric values remain exact integer paise. The model’s default export schema remains unchanged.

### Reports & exports
Open the Reports navigation item, use the date inputs to narrow dated records, and clear/reset the range to return to the default. Download the report CSV or choose **Print / Save as PDF** to use your browser’s native print dialog. Select Save as PDF if available. Reports use browser-local sample records only; no data is uploaded.

Appointment reports filter appointment dates only; billing is an independent all-record snapshot because invoices lack a date field. The report CSV contains dated appointment status counts; full financial record exports retain INR paise columns.
