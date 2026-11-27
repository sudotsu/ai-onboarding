# Calibration testing

Status: scaffold only; no experimental runs or effectiveness results.

Start with the experimental protocol, then freeze the preregistration, curriculum version, model configurations, benchmark items, grading rubric and execution order before collecting scored responses. Capture participant baseline before onboarding.

- `configs/`: model, condition and experiment manifests.
- `benchmark/`: pilot, development and validation item templates; holdout stored separately.
- `rubric/`: grading criteria and record schemas.
- `harness/`: deliberately unimplemented runner stages and adapter interfaces.
- `results/`: artifact manifest and report template, never private raw data in Git.
- `case-studies/`: consent and baseline/post-onboarding template.
- `decisions/`: decision and deviation logs.

The main protocol controls methodology. All sample thresholds are provisional until preregistered. Do not populate holdout questions or grading keys in a location accessible to target models or curriculum developers. No credentials or identifiable participant records belong in Git.
