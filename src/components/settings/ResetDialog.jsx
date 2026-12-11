import Dialog from '../ui/Dialog'
import Button from '../ui/Button'

export default function ResetDialog({ open, onClose, onConfirm }) {
  return (
    <Dialog open={open} title="حذف كل البيانات" onClose={onClose}>
      <p className="leading-relaxed text-muted">سيُحذف السجل والخطة والصيام الجاري من هذا الجهاز، ولا يمكن التراجع. إذا أردت الاحتفاظ بنسخة، صدّر بياناتك أولاً.</p>
      <div className="flex gap-3">
        <Button onClick={onConfirm} className="flex-1">
          احذف كل شيء
        </Button>
        <Button variant="outline" onClick={onClose} className="flex-1">
          إلغاء
        </Button>
      </div>
    </Dialog>
  )
}
