import React from 'react';
import { FlowerType } from '../../types';
import { RoseSvg } from './RoseSvg';
import { SunflowerSvg } from './SunflowerSvg';
import { TulipSvg } from './TulipSvg';
import { DaisySvg } from './DaisySvg';
import { CherryBlossomSvg } from './CherryBlossomSvg';
import { BabyBreathSvg } from './BabyBreathSvg';
import { VelvetRoseSvg } from './VelvetRoseSvg';
import { YellowBlossomSvg } from './YellowBlossomSvg';

interface Props {
  type: FlowerType;
  className?: string;
  isFloating?: boolean;
  withStem?: boolean;
}

export const FlowerRenderer: React.FC<Props> = ({
  type,
  className = 'w-28 h-28',
  isFloating = false,
  withStem = true
}) => {
  switch (type) {
    case 'rose':
      return <RoseSvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'sunflower':
      return <SunflowerSvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'tulip':
      return <TulipSvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'daisy':
      return <DaisySvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'cherry_blossom':
      return <CherryBlossomSvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'baby_breath':
      return <BabyBreathSvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'yellow_blossom':
      return <YellowBlossomSvg className={className} isFloating={isFloating} withStem={withStem} />;
    case 'grand_rose':
      return <VelvetRoseSvg className={className} isFloating={isFloating} withStem={withStem} />;
    default:
      return <YellowBlossomSvg className={className} isFloating={isFloating} withStem={withStem} />;
  }
};
