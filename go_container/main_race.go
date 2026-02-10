package main

import (
	"fmt"
	"math"
	"time"
)

// worker does some math and prints results concurrently.
func worker(id int, input <-chan int, done chan<- string) {
	for n := range input {
		sum := 0
		for i := 1; i <= n; i++ {
			sum += i
		}
		root := math.Sqrt(float64(sum))
		fmt.Printf("worker %d: n=%d sum=%d sqrt=%.2f\n", id, n, sum, root)
	}
	done <- fmt.Sprintf("worker %d finished", id)
}

// raceyCounterDemo intentionally reads/writes shared data without locks to trigger the race detector.
func raceyCounterDemo() {
	counter := 0
	stop := make(chan struct{})

	go func() {
		for i := 0; i < 1000; i++ {
			counter++ // unsynchronized write
			time.Sleep(1 * time.Millisecond)
		}
		close(stop)
	}()

	go func() {
		for {
			select {
			case <-stop:
				return
			default:
				fmt.Printf("peek counter=%d\n", counter) // unsynchronized read
				time.Sleep(2 * time.Millisecond)
			}
		}
	}()

	<-stop
	time.Sleep(20 * time.Millisecond) // let the reader spin a bit longer
}

func main() {
	jobs := make(chan int)
	done := make(chan string, 2)

	go worker(1, jobs, done)
	go worker(2, jobs, done)

	for _, n := range []int{3, 5, 7, 9, 11} {
		jobs <- n
	}
	close(jobs)

	for i := 0; i < 2; i++ {
		fmt.Println(<-done)
	}

	raceyCounterDemo()

	// Small delay so output ordering is easier to observe when stepping.
	time.Sleep(100 * time.Millisecond)
}
