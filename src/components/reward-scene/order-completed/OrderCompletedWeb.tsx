import { orderExample } from '@/data/order.example';
import type { ScenePass } from '@/types/reward-scene.types';

import { BrowserWindow } from '../BrowserWindow';
import { Celebration } from '../Celebration.shared';
import { WebCheckout } from './WebCheckout';
import { WebConfirmation } from './WebConfirmation';

type Props = { pass: ScenePass };

export function OrderCompletedWeb({ pass }: Props) {
  return (
    <BrowserWindow urls={<OrderUrls />}>
      <WebCheckout />
      <WebConfirmation />
      <Celebration pass={pass} />
    </BrowserWindow>
  );
}

function OrderUrls() {
  return (
    <>
      <span
        data-part="url-checkout"
        className="absolute inset-0 flex items-center justify-center opacity-0"
      >
        {orderExample.urls.checkout}
      </span>
      <span
        data-part="url-order"
        className="absolute inset-0 flex items-center justify-center"
      >
        {orderExample.urls.order}
      </span>
    </>
  );
}
