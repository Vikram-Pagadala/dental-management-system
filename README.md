<p align="center"><img src="mark.svg" width="80" alt="Dentora logo"></p>
<h1 align="center">Dentora · Dental Practice Management</h1>
<p align="center">Appointment-first care coordination for outpatient dental practices.</p>
<p align="center"><a href="https://vikram-pagadala.github.io/dental-management-system/">Open workspace</a> · <a href="GUIDE.md">Walkthrough</a> · <a href="https://github.com/Vikram-Pagadala/dental-management-system/issues">Contribute</a></p>

## Practice workspace
Dentora brings front desk, dental chair schedules, patient records, care-plan tracking and operations together. It uses the established browser-local architecture, no dependencies and no external backend.

| Core workflow | What to explore |
|---|---|
| Appointments | Schedule with dentist/patient/chair conflict checks; check in and record completion |
| Patient directory | Reference labels and recall dates |
| Dentist directory | Provider labels and specialties |
| Chair management | Availability and maintenance; no inpatient facilities |
| Tooth chart | Clickable adult FDI chart for recording sample observations |
| Treatment plans | Sample procedure, tooth, estimate and progress |
| Billing | Invoice totals, paid values and balances |
| Supplies | Stock and reorder threshold alerts |
| Sterilization | Administrative batch-review log |
| Follow-ups | Recall and progress follow-up queue |

Additional tools: interactive dashboard, records search and sort, CSV reports, local staff and leave management, shift scheduling, illustrative payroll, generic WhatsApp drafts, system/light/dark theme, and first-visit walkthrough.

## Start
- Account: `admin@dentora.com`
- Access code: `Admin#9999`
- Choose **Fill account details**, then **Open sample workspace**.
- Open **Explore guide** to locate the controls.

## Run locally
```sh
npm test
python3 -m http.server 8000
```
Then open http://localhost:8000. No package installation required.

## Data boundaries
All records are synthetic and local to the browser. Sign-in is only a sample workspace switch, not real authentication. Do not enter real patient data. The tooth chart, treatment plan, sterilization log and payroll tools record sample administrative data; they do not give clinical advice, verify sterilization effectiveness, process funds or provide compliance guarantees. Production use needs a securely authenticated backend, auditability, access controls, verified clinical workflows and privacy safeguards.

## Contribute
Open an issue with a reproducible sample-only scenario, expected behavior and test. See [CONTRIBUTING](CONTRIBUTING.md), [Security](SECURITY.md) and [Guide](GUIDE.md). MIT licensed.

All monetary values are INR (₹). Rate and amount inputs use integer paise (100 paise = ₹1); displayed totals use Indian rupee formatting.

Downloaded billing and treatment-plan CSV files label money columns with `_inr_paise`; numeric values remain exact integer paise. The model’s default export schema remains unchanged.

### Reports & exports
Open the Reports navigation item, use the date inputs to narrow dated records, and clear/reset the range to return to the default. Download the report CSV or choose **Print / Save as PDF** to use your browser’s native print dialog. Select Save as PDF if available. Reports use browser-local sample records only; no data is uploaded.
