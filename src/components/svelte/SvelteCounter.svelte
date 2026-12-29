<script>
  import { NumberInput } from '@ark-ui/svelte/number-input'
  import Icon from '@iconify/svelte'
  import { readable } from 'svelte/store'
  import { $counter as counterAtom } from '@/stores/counter'

  const count = readable(counterAtom.get(), (set) => {
    // Sync initially
    set(counterAtom.get())
    // Listen for changes
    return counterAtom.listen(set)
  })
</script>

<div class='rounded border border-border bg-surface p-4 shadow-sm'>
  <h2 class='mb-4 text-xl font-bold text-foreground'>Svelte (Ark UI - Shared State)</h2>

  <NumberInput.Root
    min={0}
    max={100}
    class='flex flex-col gap-2'
    value={[
      $count.toString(),
    ]}
    onValueChange={details => counterAtom.set(details.valueAsNumber)}
  >
    <NumberInput.Label class='text-sm font-medium text-muted-foreground'>Quantity</NumberInput.Label>
    <div class='flex items-center gap-2'>
      <NumberInput.Control>
        <NumberInput.DecrementTrigger
          class='rounded border border-border bg-surface-hover px-3 py-2 hover:bg-surface-active text-foreground'
        >
          <Icon icon='lucide:minus' />
        </NumberInput.DecrementTrigger>
      </NumberInput.Control>
      <NumberInput.Input class='w-20 rounded border border-border bg-surface py-2 text-center text-foreground' />
      <NumberInput.Control>
        <NumberInput.IncrementTrigger
          class='rounded border border-border bg-surface-hover px-3 py-2 hover:bg-surface-active text-foreground'
        >
          <Icon icon='lucide:plus' />
        </NumberInput.IncrementTrigger>
      </NumberInput.Control>
    </div>
  </NumberInput.Root>
</div>
