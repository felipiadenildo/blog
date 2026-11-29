// What closes each kind of post, and why (the full table is in the design reference, /colophon/design/).
// progress: "Where am I?", only where there is something to learn and practice.
// useful: "Was this useful?", where the answer can change what gets written next.
// cite: in "Pass it on", for posts someone could reference in their own work.
// comments: the question that invites the right kind of comment.
const teach = { progress: true, useful: true, cite: true };

export default {
  "deep-dive": { ...teach, comments: "Questions, corrections or a different way to explain it are all welcome." },
  review: { ...teach, comments: "A paper I missed, or a claim the sources do not support? Point to it." },
  explorable: { ...teach, comments: "Found a setting that does something surprising? Share the values." },
  guide: { ...teach, comments: "Stuck on a step, or did it work differently for you? Say which step." },
  note: { progress: false, useful: true, cite: true, comments: "A correction or a good link to add is welcome." },
  hub: { progress: false, useful: false, cite: false, comments: "Questions about the course, or a subject you would like to read about first?" },
  "field-notes": { progress: false, useful: true, cite: false, comments: "Work with a colony, or know a better way to do this? Tell the story." },
};
