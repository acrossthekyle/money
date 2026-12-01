'use client';

import Ui from '@/ui';

import { useModel } from './model';

export default function Delete() {
  const { handleOnClick, holding } = useModel();

  return (
    <Ui.Form.Delete onClick={handleOnClick}>
      Delete {holding?.type === 'property' ? 'asset' : 'account'} from portfolio
    </Ui.Form.Delete>
  );
};
