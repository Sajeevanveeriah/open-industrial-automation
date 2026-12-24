# open-industrial-automation handoff

The production analysis page linked to a missing file at the site root. Its Reference plant link now opens the plant overview. Engineering workshop still opens the classic workshop. The delivery test checks both links below the site prefix and verifies that the two pages exist in the build.

24 December 2026: Updated the Vite development server and patched the Windows packaging dependencies. Both npm audits returned zero findings. Before removing an override, verify the resolved versions in the Windows lockfile, rerun the Windows tests and check the clean-install workflow on the pull request.

The plant overview and study reader link to the [ten-stage practice course](https://industrial-systems-academy.pages.dev/stage-lessons.html). It opens the companion 3D academy, where each lesson leads to the equipment and controls used for its exercise.

The plant overview links to `study/index.html`. The static build copies the lesson and its media from `simulator/study/` to `dist/study/`. The service worker treats this directory as an independent route. Lesson return links use `../index.html#plant` or another existing simulator route such as `#production` or `#control`.

The plant facility controls connect raw-lot selection and water-service readiness to simulated process behaviour. The separate `facility-services/` browser workbench covers synthetic building-services commissioning. Preserve its independent-page routing in the migration service worker. Test the plant transitions and endpoint handover paths before publishing.

Develop the browser and Windows engineering workshop alongside the potato-process simulation.

## Windows build dependencies, 12 December 2026

The `fix/windows-dependency-advisories-20261212` branch upgrades cross-spawn to 7.1.2 and tar to 7.5.24 in the Windows lockfile. Two of the 20 confirmed advisory ranges no longer match. The remaining 18 are in tar and minimatch. The published Electron Builder 26 releases do not accept the required major upgrades; [electron-builder issue #10683](https://github.com/electron-userland/electron-builder/issues/10683) tracks that work. The Windows npm audit still reports one high and eleven moderate findings. No Electron runtime, simulation or control code changed.

The local source check, static build and all 213 delivery, simulation and workshop tests passed. The Windows tests passed six checks and skipped the optional FreeCAD conversion. Separate fixtures checked successful spawning, a missing executable and reading an archive entry with the upgraded packages. The Electron and NSIS binaries were not downloaded, so no native window or installer was tested. No external simulator or controller was used.

## 2026-11-15 revision - Voltwyn Factory Floor Proving Ground

The plant overview and navigation link to `proving-ground/index.html`. The original plant and workshop remain available. The build copies static assets to `dist/`; the new scene imports the bundled Three.js. The service worker permits the new independent route.

- `simulator/proving-ground/model.mjs`: equipment register, fixed 8 ms simulated scan, demand and interlock logic, plant metrics, JSON frames and six isolated FAT trials.
- `scene.mjs`: selectable equipment, animated machinery and product, camera presets, custom orbit/pan/zoom and a selectable floor-plan fallback.
- `cockpit.mjs`, `cockpit.css` and `index.html`: controls, local Melbourne clock, plant KPIs, trends and a pausable console.
- Verification: `npm test` passed. Six new model test groups covered independent numerical expectations, scan ordering, physical motion, fault recovery, payload rejection and isolated FAT outcomes. Chrome rendered the four-zone view at 1440 x 940 and the narrow layout at 390 x 844. The desktop inspection observed 18.4 t/h at nominal speed and 0.0 t/h after an intake jam.
- Repeat the HTTP and browser checks using the README commands. The Pages workflow also checks the deployed commit and exercises the proving ground at its public URL. Protocol messages, process costs, temperatures and PLC scan values are simulated. No industrial hardware was used.

Claude Opus independently reviewed the simulation and cockpit. The fault injector and normal heat response use the same trip comparator. A stopped wash drum reports zero drive torque unless jammed. A paused model preserves its trend history. On clipboard permission failure, the selected frame stays paused for manual copying.

The first public deployment returned HTTP 200 and matched merge `0d0e839`. Its desktop browser check found a 404 for the browser's implicit domain-root favicon. The proving-ground page now specifies the existing repository icon at `../icon.svg`. The browser regression checks console errors as well as uncaught exceptions.

Rollback inspection: `git checkout backup-pre-3d-twin-20261115` restores the pre-change working tree at `1deec98da635b7846ec4ad0c5243f2f180119087`. Changing the local checkout does not revert a public deployment. To roll the public site back, revert the merged change on main through the normal release workflow and verify Pages.

## Work at 5 November 2026

Source baseline: [main at e196d09b](https://github.com/Sajeevanveeriah/open-industrial-automation/commit/e196d09ba7d8e7c13c532f3e324fa1d5ed4696fb). Use the linked revision to distinguish these changes from later work.

- Exercise deployed viewport modules on the public origin ([86d194b0](https://github.com/Sajeevanveeriah/open-industrial-automation/commit/86d194b0476a8a754ddae9db5d2faa27d32e7197), 05 Nov 2026).
- Enable site part IDs only after project fields initialise ([b158a70a](https://github.com/Sajeevanveeriah/open-industrial-automation/commit/b158a70ab0e34ccd96b76572bbe744e679f657c5), 05 Nov 2026).

## Resume here

Check the relevant exercise against the acceptance register in TASKS.md. The plant is illustrative. Physical commissioning and external simulator runs require independent evidence.

GitHub showed no open pull requests or issues at this revision. Check the [work queue](https://github.com/Sajeevanveeriah/open-industrial-automation/pulls) and any local changes before choosing a task.

## Files and checks

[README.md](README.md), [TASKS.md](TASKS.md), [docs/design/Workshop-Requirements.md](docs/design/Workshop-Requirements.md), [windows/README.md](windows/README.md).

Local commands declared in [package.json](package.json): `npm run test`, `npm run build`. Record the command and result against the revision tested.

Start with [.github/workflows/ci.yml](.github/workflows/ci.yml) for hosted check definitions. Confirm the run belongs to the commit under review.

At the source revision, GitHub reported pending across 3 check or status entries. [View checks](https://github.com/Sajeevanveeriah/open-industrial-automation/commit/e196d09ba7d8e7c13c532f3e324fa1d5ed4696fb/checks).
