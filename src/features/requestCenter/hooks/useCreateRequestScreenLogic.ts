import { goBack } from "@routes/navigation_handler";
import { useState } from "react";


export const useCreateRequestScreenLogic = () => {
    const [isLoadingDocument, setIsLoadingDocument] = useState(false);


    
    const handleBackPress = () => {
        goBack();
      };

      

      return {
        handleBackPress,
        isLoadingDocument,
      }
}