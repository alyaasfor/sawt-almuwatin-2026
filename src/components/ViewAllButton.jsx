import Button from './Button'

// «عرض الكل» link at the top of a card
export default function ViewAllButton({ to }) {
  return (
    <Button to={to} variant="link">
      عرض الكل
    </Button>
  )
}