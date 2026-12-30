import { Injectable } from '@angular/core';
import { LoadAdapter } from '@preforms/angular/core';
import { Observable } from 'rxjs';

/**
 * Serves `websocket` triggers. This one makes its quotes up, so the demo needs no server.
 * A real one opens a `WebSocket(trigger.url)` here, passes each parsed message to
 * `subscriber.next`, and closes the socket in the returned teardown.
 */
@Injectable()
export class SimulatedQuoteAdapter implements LoadAdapter {
  protocol = 'websocket';

  execute() {
    return new Observable((subscriber) => {
      let mid = 1.085;
      let count = 0;
      let timer: ReturnType<typeof setTimeout>;

      const send = () => {
        // A random walk that drifts back to 1.085, with a spread that widens at times.
        mid += (Math.random() - 0.5) * 0.0003 + (1.085 - mid) * 0.02;
        const half = 0.00005 + Math.random() * 0.00006;
        subscriber.next({
          bid: Number((mid - half).toFixed(5)),
          ask: Number((mid + half).toFixed(5)),
          time: Date.now(),
          id: `q-${Date.now().toString(36)}-${++count}`,
        });
        // Real ticks arrive unevenly.
        timer = setTimeout(send, 250 + Math.random() * 1250);
      };

      send();
      return () => clearTimeout(timer);
    });
  }
}
