import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { ProfileModule } from './profile/profile.module';
import { LocationModule } from './location/location.module';
import { LikeModule } from './like/like.module';
import { MatchModule } from './match/match.module';
import { ChatModule } from './chat/chat.module';
import { MessageModule } from './message/message.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { MediaModule } from './media/media.module';
import { BlockModule } from './block/block.module';

@Module({
  imports: [PrismaModule, UserModule, ProfileModule, LocationModule, LikeModule, MatchModule, ChatModule, MessageModule, SubscriptionModule, MediaModule, BlockModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
