import {FormProvider, useForm, useWatch} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type Project, projectFormSchema, type ProjectFormValues, toFormValues} from "@data/project";
import {useAppData} from "@lib/useAppData";
import {Button} from "@ui/button";
import {DialogClose, DialogFooter} from "@ui/dialog";
import {Field, FieldError, FieldGroup} from "@ui/field";
import {Input} from "@ui/input";
import DetectionRulesField from "./DetectionRulesField";
import ProjectIconField from "./ProjectIconField";
import {ScrollArea} from "@ui/scroll-area";
import {AlertDialogAction} from "@ui/alert-dialog";
import {FormattedMessage, useIntl} from "react-intl";
import {useId} from "react";
import FormLabel from "@components/widgets/form/FormLabel";
import {loginItemMaxLengths} from "@data/items";
import {Trash2Icon} from "lucide-react";

type Props = {
    project?: Project;
    onSaved: (projectId: string) => void;
    onDelete?: (projectId: string) => void;
};

const ProjectForm = ({project, onSaved, onDelete}: Props) => {
    const intl = useIntl();
    const nameFieldId = useId();
    const {updateData} = useAppData();
    const form = useForm<ProjectFormValues>({
        resolver: zodResolver(projectFormSchema(intl)),
        defaultValues: toFormValues(project),
    });
    const name = useWatch({control: form.control, name: "name"});
    const {errors, isSubmitting} = form.formState;
    const save = async (values: ProjectFormValues) => {
        const projectId = project?.id ?? crypto.randomUUID();

        try {
            await updateData((current) => ({
                ...current,
                projects: project
                    ? current.projects.map((existing) => existing.id === projectId
                        ? {...existing, ...values}
                        : existing)
                    : [...current.projects, {id: projectId, items: [], ...values}],
            }));
            onSaved(projectId);
        } catch {
            form.setError(
                "root",
                {message: intl.formatMessage({id: "cannot-save-project"})},
            );
        }
    };

    return (
        <FormProvider {...form}>
            <form
                className={"flex min-h-0 flex-col gap-4"}
                onSubmit={form.handleSubmit(save)}
                noValidate
            >
                <ScrollArea className={"-mx-4 flex min-h-0 flex-col"}>
                    <FieldGroup className={"gap-5 px-4 py-1"}>
                        <Field data-invalid={!!errors.name}>
                            <FormLabel
                                htmlFor={nameFieldId}
                                tip={
                                    <FormattedMessage
                                        id={"character-count"}
                                        values={{count: name.length, max: loginItemMaxLengths.name}}
                                    />
                                }
                            >
                                <FormattedMessage id={"name"}/>
                            </FormLabel>

                            <Input
                                {...form.register("name")}
                                id={nameFieldId}
                                placeholder="Customer portal"
                                autoComplete="off"
                                aria-invalid={!!errors.name}
                                aria-describedby="project-name-error"
                            />

                            <FieldError
                                id="project-name-error"
                                errors={[errors.name]}
                            />
                        </Field>

                        <ProjectIconField/>
                        <DetectionRulesField/>
                    </FieldGroup>
                </ScrollArea>

                <FieldError errors={[errors.root]}/>

                <DialogFooter>
                    {
                        (project && onDelete) &&
                        <Button
                            type="button"
                            variant="destructive"
                            className={"sm:mr-auto"}
                            onClick={() => onDelete(project.id)}
                        >
                            <Trash2Icon/>
                            <FormattedMessage id={"delete-project"}/>
                        </Button>
                    }

                    <DialogClose
                        render={<Button type="button" variant="outline"/>}
                    >
                        <FormattedMessage id={"cancel"}/>
                    </DialogClose>

                    <AlertDialogAction
                        type="submit"
                        disabled={isSubmitting}
                    >
                        <FormattedMessage
                            id={project ? "save-changes" : "create-project"}
                        />
                    </AlertDialogAction>
                </DialogFooter>
            </form>
        </FormProvider>
    );
};

export default ProjectForm;