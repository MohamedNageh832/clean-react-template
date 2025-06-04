import { useEffect, useState } from "react";
import Joyride, { CallBackProps, STATUS, Step, Styles } from "react-joyride";
import { Header, ParticipantsTable } from "@/features/participants";
import { useTranslation } from "react-i18next";
import { useDirection } from "../hooks";

const HomePage = () => {
  const [run, setRun] = useState(false);
  const { t } = useTranslation(["common", "participants"]);
  const { direction } = useDirection();

  const steps: Step[] = [
    {
      target: '[data-tour="search-input"]',
      content: t("participants:onBoarding.search"),
      disableBeacon: true,
    },
    {
      target: '[data-tour="search-select"]',
      content: t("participants:onBoarding.searchBy"),
    },
    {
      target: '[data-tour="create-participant"]',
      content: t("participants:onBoarding.createParticipant"),
    },
    {
      target: '[data-tour="upload-participants"]',
      content: t("participants:onBoarding.uploadParticipants"),
    },
    {
      target: '[data-tour="download-button"]',
      content: t("participants:onBoarding.downloadParticipants"),
    },
  ];

  const [stepIndex, setStepIndex] = useState(0);
  const totalSteps = steps.length;

  const styles: Partial<Styles> = {
    options: {
      zIndex: 10000,
      arrowColor: "#fff",
      backgroundColor: "#fff",
      primaryColor: "#6c48c5",
      textColor: "#333",
      overlayColor: "rgba(0, 0, 0, 0.5)",
    },
    tooltipContainer: {
      direction,
    },
    buttonClose: {
      display: "none",
    },
  };

  // Auto-start the tour on mount
  useEffect(() => {
    setRun(true);
  }, []);

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { index, status } = data;
    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      setRun(false);
    } else {
      setStepIndex(index);
    }
  };

  return (
    <>
      <Joyride
        steps={steps}
        run={run}
        continuous
        showProgress
        showSkipButton
        hideCloseButton
        spotlightClicks={true}
        callback={handleJoyrideCallback}
        styles={styles}
        disableOverlayClose
        disableScrolling={true}
        floaterProps={{ disableAnimation: true }}
        locale={{
          back: t("common:actions.back"),
          close: t("common:actions.close"),
          last: t("common:actions.finish"),
          next: t("common:actions.next"),
          skip: t("common:actions.skip"),
          nextLabelWithProgress: t("common:actions.nextLabelWithProgress", {
            currentStep: stepIndex + 1,
            totalSteps,
          }),
        }}
      />
      <Header />
      <ParticipantsTable />
    </>
  );
};

export default HomePage;
