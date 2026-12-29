import { NumberInput } from '@ark-ui/react/number-input'
/** @jsxImportSource react */
import { Icon } from '@iconify/react'
import { useStore } from '@nanostores/react'
import { $counter } from '@/stores/counter'

export default function ReactCounter() {
  const count = useStore($counter)

  return (
    <div className="rounded border border-border bg-surface p-4 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-foreground">React (Ark UI - Shared State)</h2>
      <NumberInput.Root
        min={0}
        max={100}
        className="flex flex-col gap-2"
        value={count.toString()}
        onValueChange={details => $counter.set(details.valueAsNumber)}
      >
        <NumberInput.Label className="text-sm font-medium text-muted-foreground">
          Quantity
        </NumberInput.Label>
        <div className="flex items-center gap-2">
          <NumberInput.Control>
            <NumberInput.DecrementTrigger className="rounded border border-border bg-surface-hover px-3 py-2 hover:bg-surface-active text-foreground">
              <Icon icon="lucide:minus" />
            </NumberInput.DecrementTrigger>
          </NumberInput.Control>
          <NumberInput.Input className="w-20 rounded border border-border bg-surface py-2 text-center text-foreground" />
          <NumberInput.Control>
            <NumberInput.IncrementTrigger className="rounded border border-border bg-surface-hover px-3 py-2 hover:bg-surface-active text-foreground">
              <Icon icon="lucide:plus" />
            </NumberInput.IncrementTrigger>
          </NumberInput.Control>
        </div>
      </NumberInput.Root>
    </div>
  )
}
