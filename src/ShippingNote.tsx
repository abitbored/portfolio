import { Link } from "./PageLink";
import { profile } from "./profile";

export const shippingNote = {
  path: "/how-this-site-ships",
  title: "How this site ships",
  description:
    "Follow a keyboard focus bug from a case study, through a browser regression test, to a production deployment.",
};

const repository = profile.github + "/portfolio";
const testedCommit = "07ae69c5a18a579a281ba8b2032bf9610557f3d2";

export function ShippingNote() {
  return (
    <article className="reading shipping-note">
      <Link className="back" to="/#projects">
        ← Selected work
      </Link>
      <small>Engineering note</small>
      <h1>{shippingNote.title}</h1>
      <p className="lead">
        Open a case study and choose “Back to selected work.” The page used to
        land in the right place with a purple box around the entire project
        list. Following that box explains how a fix gets from my editor to this
        site.
      </p>
      <h2>Why the box appeared</h2>
      <p>
        The return link points to <code>/#projects</code>. On arrival the page
        scrolls to that section and gives it keyboard focus. The browser applied
        the same focus outline used on links to a section tall enough to contain
        five case studies.
      </p>
      <figure className="focus-comparison">
        {["Before", "After"].map((stage) => (
          <div key={stage} aria-hidden="true">
            <small>{stage}</small>
            <div className="focus-example">
              <strong>Selected work</strong>
              <i />
              <i />
            </div>
          </div>
        ))}
        <figcaption>
          The outline used to surround the list. The fix marks the heading with
          an underline when focus is visible.
        </figcaption>
      </figure>
      <h2>What the test protects</h2>
      <p>
        Scrolling alone would fix the appearance but leave a keyboard visitor’s
        next step uncertain. I kept focus on the section and changed its visual
        cue. Pressing Tab should now land on the first case-study link with its
        own visible outline.
      </p>
      <p>
        The Playwright test follows the return link, checks the section’s focus
        and computed outline, then presses Tab and checks the link. This catches
        a future change that looks fine with a mouse but breaks the keyboard
        journey.
      </p>
      <a
        href={
          repository +
          "/blob/" +
          testedCommit +
          "/tests/portfolio.spec.ts#L69-L75"
        }
      >
        Read the regression test
      </a>
      <h2>From branch to production</h2>
      <ol>
        <li>
          <strong>Review the branch.</strong> I opened{" "}
          <a href={repository + "/pull/2"}>pull request #2</a> against{" "}
          <code>main</code>. Vercel built a preview of the branch so the change
          could be tried before merging.
        </li>
        <li>
          <strong>Check the build.</strong> GitHub Actions installed the locked
          dependencies, checked formatting, lint and types, ran unit tests,
          built the site, and ran the browser tests against that build.{" "}
          <a href={repository + "/actions/runs/46440556558"}>
            See the passing CI run
          </a>
          .
        </li>
        <li>
          <strong>Ship the merge.</strong> Merging the PR updated{" "}
          <code>main</code>. Vercel built that commit and served the generated
          HTML, CSS, and JavaScript at the production domain.{" "}
          <a
            href={
              repository + "/commit/3a49c6d132ecdcae0fda531dfbfbc88225735448"
            }
          >
            View the shipped commit
          </a>
          .
        </li>
      </ol>
    </article>
  );
}
