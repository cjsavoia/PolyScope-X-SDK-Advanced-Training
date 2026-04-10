# my-daemon-application.component.ts

## Import PayloadLimits

Add `PayloadLimits` to the existing import from the contribution API:

```typescript
import {
    ApplicationPresenterAPI, ApplicationPresenter, RobotSettings, PayloadLimits
} from '@universal-robots/contribution-api';
```

## Declare the response property

```typescript
apiResponse: Promise<PayloadLimits> | null = null;
```

## Button handler method

```typescript
onButtonPress(): void {
    this.apiResponse = this.applicationAPI.safetyService.getPayloadLimits();
}
```
