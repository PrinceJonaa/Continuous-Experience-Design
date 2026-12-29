// One instance per independent preview or analysis job.
// Check the source revision again before applying a delayed result.
export function latest(currentRevision,apply) {
  let sequence=0;
  return async function run(work) {
    const id=++sequence, revision=currentRevision();
    const result=await work();
    if(id!==sequence || revision!==currentRevision())return false;
    apply(result);
    return true;
  };
}
