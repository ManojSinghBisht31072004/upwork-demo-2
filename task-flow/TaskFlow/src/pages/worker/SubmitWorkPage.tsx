import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PortalLayout } from '../../components/PortalLayout';
import { SubmitWorkForm } from '../../components/SubmitWorkModal';
import { useApp } from '../../context/AppContext';

export function SubmitWorkPage() {
  const { assignmentId } = useParams<{ assignmentId: string }>();
  const { assignments, tasks, submissions, currentWorker } = useApp();
  const navigate = useNavigate();

  const assignment = assignments.find(
    (a) => a.id === assignmentId && a.workerId === currentWorker.id
  );
  const task = assignment
    ? tasks.find((t) => t.id === assignment.taskId)
    : undefined;
  const existingSubmission = assignment
    ? submissions.find((s) => s.assignmentId === assignment.id)
    : undefined;

  return (
    <PortalLayout role="worker" pageTitle="Submit Work">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          to="/worker/my-tasks"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to My Tasks</span>
        </Link>

        {!assignment || !task ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-slate-900">
              Assignment not found
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              The selected task assignment could not be located in your queue.
            </p>
            <Link
              to="/worker/my-tasks"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Return to My Tasks
            </Link>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Submit Completion Evidence
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Provide notes and verifiable evidence links for QA review.
              </p>
            </div>

            <div className="mt-6">
              <SubmitWorkForm
                assignment={assignment}
                task={task}
                initialNotes={existingSubmission?.completionNotes || ''}
                initialUrl={existingSubmission?.evidenceUrl || ''}
                adminFeedback={
                  existingSubmission?.status === 'changes_requested'
                    ? existingSubmission.adminFeedback
                    : undefined
                }
                onSuccess={() => navigate('/worker/my-tasks')}
                onCancel={() => navigate('/worker/my-tasks')}
              />
            </div>
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
