# AI Onboarding

A model-agnostic curriculum and experimental framework for improving human–AI collaboration: accuracy, intellectual independence, contextual judgment, uncertainty discipline and useful communication.

**Status:** research scaffold, not a validated product. No scored experiments have been run. The project does not seek to bypass model safeguards.

## Start here

1. Read [STATUS.md](STATUS.md) and the [experimental protocol](testing/AI_Calibration_Experimental_Protocol.md).
2. Before exposing a participant to the curriculum, capture a consented baseline using the [participant template](testing/case-studies/participant-template.md). If a full benchmark is not frozen, label the baseline exploratory.
3. Freeze the actual curriculum, model configurations, benchmark and rubric before scored runs.
4. Use the same-model baseline and intervention conditions; keep the personalized reference diagnostic only.
5. Preserve raw evidence in controlled storage and publish only approved redacted reports.

## Repository map

- curriculum/: versioned onboarding materials and calibration prompts.
- platforms/: platform-specific setup and limitations.
- testing/: protocol, benchmark, scoring, adapters and evidence templates.
- docs/: methodology, architecture and operations.
- product/: demand and commercialization validation, not claims of effectiveness.
- scripts/: development checks and future packaging utilities.
- releases/: release manifests and evidence gates.

The original 27-file testing scaffold is preserved; the surrounding structure is a reconstruction of the planned full repository because the prior full bundle was unavailable during import. Python is provisional. Licensing is undecided; no redistribution rights are implied.
