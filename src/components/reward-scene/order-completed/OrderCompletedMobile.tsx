import type { ScenePass } from '@/types/reward-scene.types';
import { Celebration } from '../Celebration.shared';
import { PhoneScreen } from '../PhoneScreen';
import { MobileBag } from './MobileBag';
import { MobileOrderStatus } from './MobileOrderStatus';
import { OrderNotification } from './OrderNotification';
import { PaymentSheet } from './PaymentSheet';

type Props = { pass: ScenePass };

export function OrderCompletedMobile({ pass }: Props) {
  return (
    <PhoneScreen>
      <MobileBag />
      <MobileOrderStatus />
      <PaymentSheet />
      <Celebration pass={pass} />
      <OrderNotification />
    </PhoneScreen>
  );
}
